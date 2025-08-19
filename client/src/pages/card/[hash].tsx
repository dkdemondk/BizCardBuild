import { useEffect } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useParams } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { BusinessCard } from "@/components/BusinessCard";
import { generateVCard } from "@/lib/vcard";
import type { BusinessCard as BusinessCardType } from "@shared/schema";

export default function PublishedCard() {
  const { hash } = useParams<{ hash: string }>();
  const { toast } = useToast();

  const { data: card, isLoading, error } = useQuery<BusinessCardType>({
    queryKey: ["/api/cards", hash],
    retry: false,
  });

  const downloadVCard = () => {
    if (!card) return;

    const vCardContent = generateVCard({
      firstName: card.firstName,
      lastName: card.lastName,
      position: card.position,
      phone: card.phone,
      email: card.email,
    });

    const blob = new Blob([vCardContent], { type: "text/vcard" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${card.firstName}_${card.lastName}.vcf`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    toast({
      title: "Контакт загружен",
      description: "vCard файл успешно загружен",
    });
  };

  const handleCall = () => {
    if (card?.phone) {
      window.location.href = `tel:${card.phone}`;
    }
  };

  const handleEmail = () => {
    if (card?.email) {
      window.location.href = `mailto:${card.email}`;
    }
  };

  const handleShare = () => {
    const url = window.location.href;
    if (navigator.share) {
      navigator.share({
        title: `${card?.firstName} ${card?.lastName} - Цифровая визитка`,
        text: `Посмотрите мою цифровую визитку`,
        url: url,
      });
    } else {
      navigator.clipboard.writeText(url);
      toast({
        title: "Ссылка скопирована",
        description: "Ссылка на визитку скопирована в буфер обмена",
      });
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
          <p className="mt-2 text-gray-600">Загрузка визитки...</p>
        </div>
      </div>
    );
  }

  if (error || !card) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <Card className="w-full max-w-md">
          <CardContent className="pt-6 text-center">
            <i className="fas fa-exclamation-triangle text-4xl text-yellow-500 mb-4"></i>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">Визитка не найдена</h1>
            <p className="text-gray-600 mb-6">
              Эта визитка может быть удалена или недоступна для просмотра.
            </p>
            <Button onClick={() => window.location.href = "/"}>
              На главную
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Business Card Display */}
        <div className="mb-8">
          <BusinessCard card={card} isPublic />
        </div>

        {/* Action Buttons */}
        <div className="space-y-4">
          <Button
            onClick={downloadVCard}
            className="w-full bg-secondary text-white hover:bg-green-700 flex items-center justify-center space-x-3 py-4"
            data-testid="button-download-vcard"
          >
            <i className="fas fa-download"></i>
            <span>Добавить в контакты</span>
          </Button>

          <div className="grid grid-cols-2 gap-4">
            <Button
              onClick={handleCall}
              className="bg-blue-600 text-white hover:bg-blue-700 flex items-center justify-center space-x-2 py-3"
              data-testid="button-call"
            >
              <i className="fas fa-phone"></i>
              <span>Позвонить</span>
            </Button>
            <Button
              onClick={handleEmail}
              className="bg-gray-600 text-white hover:bg-gray-700 flex items-center justify-center space-x-2 py-3"
              data-testid="button-email"
            >
              <i className="fas fa-envelope"></i>
              <span>Написать</span>
            </Button>
          </div>

          <Button
            onClick={handleShare}
            variant="outline"
            className="w-full flex items-center justify-center space-x-3 py-3"
            data-testid="button-share"
          >
            <i className="fas fa-share"></i>
            <span>Поделиться визиткой</span>
          </Button>
        </div>

        {/* Footer */}
        <div className="text-center mt-8 text-gray-500 text-sm">
          <p>
            Создано с помощью{" "}
            <a href="/" className="text-primary hover:underline">
              BusinessCard Builder
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
