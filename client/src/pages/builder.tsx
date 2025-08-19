import { useState, useEffect } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useParams, useLocation } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/hooks/useAuth";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { isUnauthorizedError } from "@/lib/authUtils";
import { BusinessCard } from "@/components/BusinessCard";
import { CardTemplates } from "@/components/CardTemplates";
import { FileUpload } from "@/components/FileUpload";
import type { BusinessCard as BusinessCardType, InsertBusinessCard } from "@shared/schema";

export default function Builder() {
  const { id } = useParams<{ id?: string }>();
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const { isAuthenticated, isLoading: authLoading } = useAuth();

  const [formData, setFormData] = useState<InsertBusinessCard>({
    title: "Моя визитка",
    firstName: "",
    lastName: "",
    position: "",
    phone: "",
    email: "",
    avatarUrl: null,
    templateId: "modern",
    backgroundColor: "#2563EB",
    gradientFrom: null,
    gradientTo: null,
    isPublished: false,
  });

  // Redirect if not authenticated
  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      toast({
        title: "Unauthorized",
        description: "You are logged out. Logging in again...",
        variant: "destructive",
      });
      setTimeout(() => {
        window.location.href = "/api/login";
      }, 500);
      return;
    }
  }, [isAuthenticated, authLoading, toast]);

  // Load existing card if editing
  const { data: existingCard, isLoading: cardLoading } = useQuery<BusinessCardType>({
    queryKey: ["/api/business-cards", id],
    enabled: !!id && isAuthenticated,
  });

  useEffect(() => {
    if (existingCard) {
      setFormData({
        title: existingCard.title,
        firstName: existingCard.firstName,
        lastName: existingCard.lastName,
        position: existingCard.position,
        phone: existingCard.phone,
        email: existingCard.email,
        avatarUrl: existingCard.avatarUrl,
        templateId: existingCard.templateId,
        backgroundColor: existingCard.backgroundColor || "#2563EB",
        gradientFrom: existingCard.gradientFrom,
        gradientTo: existingCard.gradientTo,
        isPublished: existingCard.isPublished,
      });
    }
  }, [existingCard]);

  const saveMutation = useMutation({
    mutationFn: async (data: InsertBusinessCard) => {
      if (id) {
        return await apiRequest("PUT", `/api/business-cards/${id}`, data);
      } else {
        return await apiRequest("POST", "/api/business-cards", data);
      }
    },
    onSuccess: async () => {
      toast({
        title: "Успешно сохранено",
        description: "Ваша визитка была сохранена",
      });
      await queryClient.invalidateQueries({ queryKey: ["/api/business-cards"] });
      if (!id) {
        setLocation("/");
      }
    },
    onError: (error) => {
      if (isUnauthorizedError(error)) {
        toast({
          title: "Unauthorized",
          description: "You are logged out. Logging in again...",
          variant: "destructive",
        });
        setTimeout(() => {
          window.location.href = "/api/login";
        }, 500);
        return;
      }
      toast({
        title: "Ошибка",
        description: "Не удалось сохранить визитку",
        variant: "destructive",
      });
    },
  });

  const handleInputChange = (field: keyof InsertBusinessCard, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleTemplateSelect = (templateId: string) => {
    const templates = {
      modern: { backgroundColor: "#2563EB", gradientFrom: "#2563EB", gradientTo: "#7C3AED" },
      classic: { backgroundColor: "#FFFFFF", gradientFrom: null, gradientTo: null },
      creative: { backgroundColor: "#EC4899", gradientFrom: "#F97316", gradientTo: "#EF4444" },
      minimal: { backgroundColor: "#111827", gradientFrom: null, gradientTo: null },
    };

    const template = templates[templateId as keyof typeof templates] || templates.modern;
    
    setFormData(prev => ({
      ...prev,
      templateId,
      ...template,
    }));
  };

  const handleColorSelect = (color: string) => {
    setFormData(prev => ({ ...prev, backgroundColor: color, gradientFrom: null, gradientTo: null }));
  };

  const handleGradientSelect = (gradientType: string) => {
    const gradients = {
      "blue-purple": { gradientFrom: "#2563EB", gradientTo: "#7C3AED" },
      "pink-red": { gradientFrom: "#EC4899", gradientTo: "#EF4444" },
      "green-blue": { gradientFrom: "#10B981", gradientTo: "#3B82F6" },
    };

    const gradient = gradients[gradientType as keyof typeof gradients];
    if (gradient) {
      setFormData(prev => ({ ...prev, ...gradient, backgroundColor: null }));
    } else {
      setFormData(prev => ({ ...prev, gradientFrom: null, gradientTo: null }));
    }
  };

  const handleAvatarUpload = (avatarUrl: string) => {
    setFormData(prev => ({ ...prev, avatarUrl }));
  };

  const handleSave = () => {
    saveMutation.mutate(formData);
  };

  const handlePublish = () => {
    saveMutation.mutate({ ...formData, isPublished: true });
  };

  if (authLoading || (id && cardLoading)) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
          <p className="mt-2 text-gray-600">Загрузка...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <Button 
                variant="ghost" 
                onClick={() => setLocation("/")}
                data-testid="button-back"
              >
                <i className="fas fa-arrow-left mr-2"></i>
                Назад
              </Button>
              <h1 className="text-2xl font-bold text-gray-900">
                {id ? "Редактировать визитку" : "Создать визитку"}
              </h1>
            </div>
            <div className="flex space-x-4">
              <Button 
                variant="outline"
                onClick={handleSave}
                disabled={saveMutation.isPending}
                data-testid="button-save"
              >
                <i className="fas fa-save mr-2"></i>
                Сохранить
              </Button>
              <Button 
                onClick={handlePublish}
                disabled={saveMutation.isPending}
                data-testid="button-publish"
              >
                <i className="fas fa-share mr-2"></i>
                Опубликовать
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Builder Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            {/* Template Selection */}
            <Card>
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold mb-4">Шаблоны</h3>
                <CardTemplates 
                  selectedTemplate={formData.templateId || "modern"} 
                  onTemplateSelect={handleTemplateSelect}
                />
              </CardContent>
            </Card>

            {/* Personal Information */}
            <Card>
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold mb-4">Личная информация</h3>
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="firstName">Имя</Label>
                    <Input
                      id="firstName"
                      value={formData.firstName}
                      onChange={(e) => handleInputChange("firstName", e.target.value)}
                      placeholder="Иван"
                      data-testid="input-firstName"
                    />
                  </div>
                  <div>
                    <Label htmlFor="lastName">Фамилия</Label>
                    <Input
                      id="lastName"
                      value={formData.lastName}
                      onChange={(e) => handleInputChange("lastName", e.target.value)}
                      placeholder="Петров"
                      data-testid="input-lastName"
                    />
                  </div>
                  <div>
                    <Label htmlFor="position">Должность</Label>
                    <Input
                      id="position"
                      value={formData.position}
                      onChange={(e) => handleInputChange("position", e.target.value)}
                      placeholder="Веб-разработчик"
                      data-testid="input-position"
                    />
                  </div>
                  <div>
                    <Label htmlFor="phone">Телефон</Label>
                    <Input
                      id="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => handleInputChange("phone", e.target.value)}
                      placeholder="+7 900 123-45-67"
                      data-testid="input-phone"
                    />
                  </div>
                  <div>
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleInputChange("email", e.target.value)}
                      placeholder="ivan@example.com"
                      data-testid="input-email"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Photo Upload */}
            <Card>
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold mb-4">Фото профиля</h3>
                <FileUpload onUpload={handleAvatarUpload} currentUrl={formData.avatarUrl} />
              </CardContent>
            </Card>

            {/* Background Settings */}
            <Card>
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold mb-4">Фон визитки</h3>
                <div className="space-y-4">
                  <div>
                    <Label className="text-sm font-medium mb-2 block">Цвет фона</Label>
                    <div className="flex space-x-2">
                      {["#2563EB", "#7C3AED", "#EC4899", "#10B981", "#111827"].map((color) => (
                        <div
                          key={color}
                          className={`w-8 h-8 rounded cursor-pointer border-2 ${
                            formData.backgroundColor === color ? "border-gray-900" : "border-gray-200"
                          }`}
                          style={{ backgroundColor: color }}
                          onClick={() => handleColorSelect(color)}
                          data-testid={`color-${color}`}
                        />
                      ))}
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="gradient">Градиент</Label>
                    <Select
                      value={
                        formData.gradientFrom && formData.gradientTo
                          ? `${formData.gradientFrom}-${formData.gradientTo}`
                          : "none"
                      }
                      onValueChange={handleGradientSelect}
                    >
                      <SelectTrigger data-testid="select-gradient">
                        <SelectValue placeholder="Выберите градиент" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="none">Нет градиента</SelectItem>
                        <SelectItem value="blue-purple">Синий → Фиолетовый</SelectItem>
                        <SelectItem value="pink-red">Розовый → Красный</SelectItem>
                        <SelectItem value="green-blue">Зеленый → Синий</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Card Preview */}
          <div className="lg:col-span-2">
            <Card>
              <CardContent className="p-8">
                <h3 className="text-lg font-semibold mb-6">Предпросмотр визитки</h3>
                
                <div className="flex justify-center mb-8">
                  <BusinessCard card={formData} />
                </div>

                {/* Share Settings */}
                <div className="bg-gray-50 rounded-lg p-6">
                  <h4 className="text-lg font-semibold mb-4">Настройки публикации</h4>
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="cardTitle">Название визитки</Label>
                      <Input
                        id="cardTitle"
                        value={formData.title}
                        onChange={(e) => handleInputChange("title", e.target.value)}
                        placeholder="Моя визитка"
                        data-testid="input-title"
                      />
                    </div>
                    {existingCard && (
                      <div>
                        <Label className="text-sm font-medium mb-2 block">Ссылка на визитку</Label>
                        <div className="flex">
                          <span className="bg-gray-100 px-3 py-2 rounded-l-lg border border-r-0 border-gray-300 text-sm text-gray-600">
                            {window.location.origin}/card/
                          </span>
                          <Input
                            value={existingCard.hash}
                            readOnly
                            className="rounded-l-none"
                            data-testid="input-hash"
                          />
                        </div>
                      </div>
                    )}
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-700">Публичная визитка</span>
                      <Switch
                        checked={formData.isPublished || false}
                        onCheckedChange={(checked) => handleInputChange("isPublished", checked)}
                        data-testid="switch-published"
                      />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
