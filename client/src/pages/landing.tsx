import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const templates = [
  { id: "modern", name: "Современный", gradient: "from-blue-500 to-purple-600" },
  { id: "classic", name: "Классический", style: "bg-white border-2 border-gray-200" },
  { id: "creative", name: "Креативный", gradient: "from-pink-400 to-red-500" },
  { id: "minimal", name: "Минималистичный", style: "bg-gray-900" }
];

export default function Landing() {
  const handleLogin = () => {
    window.location.href = "/api/login";
  };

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
              <a href="#templates" className="text-gray-700 hover:text-primary transition-colors">Шаблоны</a>
              <a href="#features" className="text-gray-700 hover:text-primary transition-colors">Возможности</a>
              <a href="#help" className="text-gray-700 hover:text-primary transition-colors">Помощь</a>
            </nav>
            <div className="flex items-center space-x-4">
              <Button 
                onClick={handleLogin}
                variant="outline"
                data-testid="button-login"
              >
                Войти
              </Button>
              <Button 
                onClick={handleLogin}
                data-testid="button-create-card"
              >
                Создать визитку
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary to-blue-700 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Создайте профессиональную <br />
              <span className="text-accent">цифровую визитку</span>
            </h1>
            <p className="text-xl mb-8 text-blue-100 max-w-2xl mx-auto">
              Современный конструктор визиток с красивыми шаблонами, 
              мгновенной публикацией и экспортом контактов
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg"
                onClick={handleLogin}
                className="bg-accent text-gray-900 hover:bg-yellow-500"
                data-testid="button-create-free"
              >
                Создать визитку бесплатно
              </Button>
              <Button 
                size="lg"
                variant="outline"
                className="border-2 border-white text-white hover:bg-white hover:text-primary"
                data-testid="button-view-examples"
              >
                Посмотреть примеры
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Templates Section */}
      <section id="templates" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Выберите шаблон визитки
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Готовые профессиональные дизайны для любой сферы деятельности
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {templates.map((template) => (
              <div key={template.id} className="group cursor-pointer" data-testid={`template-${template.id}`}>
                <div className={`rounded-xl p-6 h-48 relative overflow-hidden transform group-hover:scale-105 transition-all duration-300 shadow-lg group-hover:shadow-xl ${
                  template.gradient ? `bg-gradient-to-br ${template.gradient}` : template.style
                }`}>
                  {template.id === "modern" && (
                    <>
                      <div className="absolute top-4 right-4">
                        <div className="w-12 h-12 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
                          <i className="fas fa-user text-white text-lg"></i>
                        </div>
                      </div>
                      <div className="absolute bottom-4 left-4 text-white">
                        <h3 className="text-lg font-bold">Иван Петров</h3>
                        <p className="text-sm opacity-90">Веб-разработчик</p>
                        <p className="text-xs opacity-75 mt-1">+7 900 123-45-67</p>
                      </div>
                    </>
                  )}
                  
                  {template.id === "classic" && (
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h3 className="text-lg font-bold text-gray-900">Анна Смирнова</h3>
                        <p className="text-sm text-gray-600">Маркетинг-директор</p>
                        <div className="mt-4 space-y-1 text-xs text-gray-500">
                          <p>+7 900 123-45-67</p>
                          <p>anna@company.com</p>
                        </div>
                      </div>
                      <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center">
                        <i className="fas fa-user text-gray-400"></i>
                      </div>
                    </div>
                  )}
                  
                  {template.id === "creative" && (
                    <>
                      <div className="absolute -top-10 -right-10 w-32 h-32 bg-white bg-opacity-10 rounded-full"></div>
                      <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-white bg-opacity-5 rounded-full"></div>
                      <div className="relative z-10">
                        <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center mb-4">
                          <i className="fas fa-palette text-pink-500"></i>
                        </div>
                        <h3 className="text-lg font-bold text-white">Мария Кузнецова</h3>
                        <p className="text-sm text-pink-100">Графический дизайнер</p>
                      </div>
                    </>
                  )}
                  
                  {template.id === "minimal" && (
                    <div className="text-white">
                      <div className="w-2 h-16 bg-accent mb-4"></div>
                      <h3 className="text-lg font-bold">Алексей Волков</h3>
                      <p className="text-sm text-gray-300">Архитектор</p>
                      <div className="mt-4 text-xs text-gray-400">
                        <p>alexey@studio.com</p>
                      </div>
                    </div>
                  )}
                </div>
                <h4 className="text-lg font-semibold mt-4 text-center">{template.name}</h4>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Почему выбирают нас?
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Современные возможности для создания и управления цифровыми визитками
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="p-8 hover:shadow-lg transition-shadow">
              <CardContent className="p-0">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-6">
                  <i className="fas fa-mobile-alt text-primary text-xl"></i>
                </div>
                <h3 className="text-xl font-semibold mb-4">Мобильная оптимизация</h3>
                <p className="text-gray-600">Ваши визитки отлично выглядят на любых устройствах - от смартфонов до планшетов</p>
              </CardContent>
            </Card>
            
            <Card className="p-8 hover:shadow-lg transition-shadow">
              <CardContent className="p-0">
                <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center mb-6">
                  <i className="fas fa-download text-secondary text-xl"></i>
                </div>
                <h3 className="text-xl font-semibold mb-4">Экспорт контактов</h3>
                <p className="text-gray-600">Автоматическая генерация vCard файлов для быстрого добавления в телефонную книгу</p>
              </CardContent>
            </Card>
            
            <Card className="p-8 hover:shadow-lg transition-shadow">
              <CardContent className="p-0">
                <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-6">
                  <i className="fas fa-link text-accent text-xl"></i>
                </div>
                <h3 className="text-xl font-semibold mb-4">Уникальные ссылки</h3>
                <p className="text-gray-600">Каждая визитка получает персональную ссылку типа hash.mydomain.com</p>
              </CardContent>
            </Card>
            
            <Card className="p-8 hover:shadow-lg transition-shadow">
              <CardContent className="p-0">
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-6">
                  <i className="fas fa-palette text-purple-600 text-xl"></i>
                </div>
                <h3 className="text-xl font-semibold mb-4">Кастомизация</h3>
                <p className="text-gray-600">Полная настройка дизайна: цвета, фоны, шрифты и расположение элементов</p>
              </CardContent>
            </Card>
            
            <Card className="p-8 hover:shadow-lg transition-shadow">
              <CardContent className="p-0">
                <div className="w-12 h-12 bg-pink-100 rounded-lg flex items-center justify-center mb-6">
                  <i className="fas fa-chart-line text-pink-600 text-xl"></i>
                </div>
                <h3 className="text-xl font-semibold mb-4">Аналитика</h3>
                <p className="text-gray-600">Отслеживайте количество просмотров и взаимодействий с вашими визитками</p>
              </CardContent>
            </Card>
            
            <Card className="p-8 hover:shadow-lg transition-shadow">
              <CardContent className="p-0">
                <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center mb-6">
                  <i className="fas fa-shield-alt text-indigo-600 text-xl"></i>
                </div>
                <h3 className="text-xl font-semibold mb-4">Безопасность</h3>
                <p className="text-gray-600">Надежная авторизация и защита персональных данных пользователей</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="col-span-2">
              <div className="flex items-center space-x-2 mb-4">
                <i className="fas fa-id-card text-primary text-2xl"></i>
                <span className="text-xl font-bold">BusinessCard Builder</span>
              </div>
              <p className="text-gray-400 mb-6 max-w-md">
                Современная платформа для создания профессиональных цифровых визиток. 
                Делитесь контактами быстро и стильно.
              </p>
              <div className="flex space-x-4">
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  <i className="fab fa-twitter text-xl"></i>
                </a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  <i className="fab fa-facebook text-xl"></i>
                </a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  <i className="fab fa-instagram text-xl"></i>
                </a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  <i className="fab fa-linkedin text-xl"></i>
                </a>
              </div>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Продукт</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#templates" className="hover:text-white transition-colors">Шаблоны</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Конструктор</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Примеры</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Цены</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Поддержка</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Помощь</a></li>
                <li><a href="#" className="hover:text-white transition-colors">FAQ</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Контакты</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Документация</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              © 2024 BusinessCard Builder. Все права защищены.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">Политика конфиденциальности</a>
              <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">Условия использования</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
