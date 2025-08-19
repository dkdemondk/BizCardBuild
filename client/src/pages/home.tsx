import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { useLocation } from "wouter";
import { isUnauthorizedError } from "@/lib/authUtils";
import type { BusinessCard } from "@shared/schema";

export default function Home() {
  const { toast } = useToast();
  const { user, isAuthenticated, isLoading } = useAuth();
  const [, setLocation] = useLocation();

  // Redirect to home if not authenticated
  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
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
  }, [isAuthenticated, isLoading, toast]);

  const { data: businessCards, isLoading: cardsLoading, error } = useQuery<BusinessCard[]>({
    queryKey: ["/api/business-cards"],
    enabled: isAuthenticated,
  });

  if (error && isUnauthorizedError(error as Error)) {
    toast({
      title: "Unauthorized",
      description: "You are logged out. Logging in again...",
      variant: "destructive",
    });
    setTimeout(() => {
      window.location.href = "/api/login";
    }, 500);
    return null;
  }

  const handleLogout = () => {
    window.location.href = "/api/logout";
  };

  const handleCreateCard = () => {
    setLocation("/builder");
  };

  const handleEditCard = (cardId: string) => {
    setLocation(`/builder/${cardId}`);
  };

  const handleShareCard = (hash: string) => {
    const url = `${window.location.origin}/card/${hash}`;
    navigator.clipboard.writeText(url);
    toast({
      title: "Ссылка скопирована",
      description: "Ссылка на визитку скопирована в буфер обмена",
    });
  };

  if (isLoading || cardsLoading) {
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
              <div className="text-2xl font-bold text-primary">
                <i className="fas fa-id-card mr-2"></i>
                BusinessCard Builder
              </div>
            </div>
            <nav className="hidden md:flex items-center space-x-8">
              <a href="#" className="text-gray-700 hover:text-primary transition-colors">Мои визитки</a>
              <a href="#" className="text-gray-700 hover:text-primary transition-colors">Помощь</a>
            </nav>
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-600">
                {(user as any)?.firstName} {(user as any)?.lastName}
              </span>
              <Button 
                variant="outline"
                onClick={handleLogout}
                data-testid="button-logout"
              >
                Выйти
              </Button>
              <Button 
                onClick={handleCreateCard}
                data-testid="button-create-card"
              >
                Создать визитку
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900" data-testid="title-dashboard">Мои визитки</h1>
            <p className="text-gray-600 mt-2">Управляйте своими цифровыми визитками</p>
          </div>
          <Button 
            onClick={handleCreateCard}
            className="flex items-center space-x-2"
            data-testid="button-create-new"
          >
            <i className="fas fa-plus"></i>
            <span>Создать новую</span>
          </Button>
        </div>

        {/* Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {businessCards && businessCards.length > 0 ? (
            businessCards.map((card) => (
              <Card key={card.id} className="overflow-hidden hover:shadow-lg transition-shadow" data-testid={`card-${card.id}`}>
                <div className={`aspect-video relative p-4 ${
                  card.gradientFrom && card.gradientTo
                    ? `bg-gradient-to-br`
                    : card.backgroundColor
                    ? `bg-[${card.backgroundColor}]`
                    : 'bg-gradient-to-br from-blue-500 to-purple-600'
                }`}
                style={{
                  background: card.gradientFrom && card.gradientTo 
                    ? `linear-gradient(to bottom right, ${card.gradientFrom}, ${card.gradientTo})`
                    : card.backgroundColor || undefined
                }}>
                  <div className="absolute top-3 right-3">
                    <div className="w-8 h-8 bg-white bg-opacity-30 rounded-full flex items-center justify-center">
                      {card.avatarUrl ? (
                        <img src={card.avatarUrl} alt="Avatar" className="w-full h-full rounded-full object-cover" />
                      ) : (
                        <i className="fas fa-user text-white text-xs"></i>
                      )}
                    </div>
                  </div>
                  <div className="absolute bottom-3 left-3 text-white">
                    <h3 className="font-semibold text-sm">{card.firstName} {card.lastName}</h3>
                    <p className="text-xs opacity-90">{card.position}</p>
                  </div>
                </div>
                
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-2 text-sm text-gray-600">
                      <i className="fas fa-eye"></i>
                      <span data-testid={`views-${card.id}`}>{card.viewCount || 0} просмотров</span>
                    </div>
                    <Badge variant={card.isPublished ? "default" : "secondary"}>
                      {card.isPublished ? "Опубликована" : "Черновик"}
                    </Badge>
                  </div>
                  
                  <div className="flex space-x-2">
                    <Button 
                      variant="outline"
                      size="sm"
                      className="flex-1"
                      onClick={() => handleEditCard(card.id)}
                      data-testid={`button-edit-${card.id}`}
                    >
                      Редактировать
                    </Button>
                    {card.isPublished && (
                      <Button 
                        size="sm"
                        className="flex-1"
                        onClick={() => handleShareCard(card.hash)}
                        data-testid={`button-share-${card.id}`}
                      >
                        Поделиться
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))
          ) : (
            <div className="col-span-full">
              <Card className="p-12 text-center border-2 border-dashed border-gray-200">
                <CardContent className="p-0">
                  <i className="fas fa-id-card text-4xl text-gray-400 mb-4"></i>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">У вас пока нет визиток</h3>
                  <p className="text-gray-600 mb-6">Создайте свою первую цифровую визитку</p>
                  <Button onClick={handleCreateCard} data-testid="button-create-first">
                    <i className="fas fa-plus mr-2"></i>
                    Создать первую визитку
                  </Button>
                </CardContent>
              </Card>
            </div>
          )}

          {/* Create New Card Option */}
          <Card 
            className="overflow-hidden hover:shadow-lg transition-shadow cursor-pointer group border-2 border-dashed border-gray-200 hover:border-primary"
            onClick={handleCreateCard}
            data-testid="card-create-new"
          >
            <div className="aspect-video flex items-center justify-center bg-gray-50 group-hover:bg-primary/5">
              <div className="text-center">
                <i className="fas fa-plus text-3xl text-gray-400 group-hover:text-primary mb-3"></i>
                <p className="text-gray-600 group-hover:text-primary font-medium">Создать новую визитку</p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
