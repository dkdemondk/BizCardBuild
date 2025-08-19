import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";

interface FileUploadProps {
  onUpload: (url: string) => void;
  currentUrl?: string | null;
}

export function FileUpload({ onUpload, currentUrl }: FileUploadProps) {
  const [uploading, setUploading] = useState(false);
  const { toast } = useToast();

  const handleFileSelect = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // Validate file type
    if (!file.type.match(/^image\/(jpeg|jpg|png|webp)$/)) {
      toast({
        title: "Неверный тип файла",
        description: "Пожалуйста, выберите изображение (JPG, PNG или WebP)",
        variant: "destructive",
      });
      return;
    }

    // Validate file size (5MB)
    if (file.size > 5 * 1024 * 1024) {
      toast({
        title: "Файл слишком большой",
        description: "Максимальный размер файла: 5MB",
        variant: "destructive",
      });
      return;
    }

    setUploading(true);

    try {
      const formData = new FormData();
      formData.append('avatar', file);

      const response = await fetch('/api/upload/avatar', {
        method: 'POST',
        body: formData,
        credentials: 'include',
      });

      if (!response.ok) {
        throw new Error('Upload failed');
      }

      const result = await response.json();
      onUpload(result.avatarUrl);
      
      toast({
        title: "Фото загружено",
        description: "Аватар успешно загружен",
      });
    } catch (error) {
      console.error("Upload error:", error);
      toast({
        title: "Ошибка загрузки",
        description: "Не удалось загрузить файл",
        variant: "destructive",
      });
    } finally {
      setUploading(false);
    }
  };

  const handleRemove = () => {
    onUpload("");
    toast({
      title: "Фото удалено",
      description: "Аватар был удален",
    });
  };

  return (
    <div className="space-y-4">
      {currentUrl ? (
        <div className="text-center">
          <img 
            src={currentUrl} 
            alt="Avatar" 
            className="w-20 h-20 rounded-full object-cover mx-auto mb-3"
          />
          <div className="space-y-2">
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => document.getElementById('avatar-input')?.click()}
              disabled={uploading}
              data-testid="button-change-avatar"
            >
              {uploading ? "Загрузка..." : "Изменить фото"}
            </Button>
            <Button 
              variant="ghost" 
              size="sm"
              onClick={handleRemove}
              data-testid="button-remove-avatar"
            >
              Удалить
            </Button>
          </div>
        </div>
      ) : (
        <div 
          className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-primary transition-colors cursor-pointer"
          onClick={() => document.getElementById('avatar-input')?.click()}
          data-testid="file-upload-area"
        >
          <i className="fas fa-cloud-upload-alt text-3xl text-gray-400 mb-2"></i>
          <p className="text-sm text-gray-600">
            {uploading ? "Загрузка..." : "Нажмите или перетащите фото"}
          </p>
          <p className="text-xs text-gray-500 mt-1">PNG, JPG до 5MB</p>
        </div>
      )}

      <input
        id="avatar-input"
        type="file"
        accept="image/jpeg,image/jpg,image/png,image/webp"
        onChange={handleFileSelect}
        className="hidden"
        disabled={uploading}
      />
    </div>
  );
}
