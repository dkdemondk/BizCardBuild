import type { BusinessCard, InsertBusinessCard } from "@shared/schema";

interface BusinessCardProps {
  card: BusinessCard | InsertBusinessCard;
  isPublic?: boolean;
}

export function BusinessCard({ card, isPublic = false }: BusinessCardProps) {
  const getBackgroundStyle = () => {
    if (card.gradientFrom && card.gradientTo) {
      return {
        background: `linear-gradient(to bottom right, ${card.gradientFrom}, ${card.gradientTo})`,
      };
    }
    return {
      backgroundColor: card.backgroundColor || "#2563EB",
    };
  };

  const getTextColor = () => {
    // For white/light backgrounds, use dark text
    if (card.backgroundColor === "#FFFFFF" || card.templateId === "classic") {
      return "text-gray-900";
    }
    return "text-white";
  };

  const fullName = `${card.firstName} ${card.lastName}`.trim();

  if (card.templateId === "classic") {
    return (
      <div className={`w-96 h-56 bg-white border-2 border-gray-200 rounded-xl p-6 shadow-xl ${isPublic ? "" : "transform hover:scale-105 transition-all duration-300"}`}>
        <div className="flex items-start justify-between h-full">
          <div className="flex-1">
            <h3 className="text-xl font-bold text-gray-900 mb-1">{fullName}</h3>
            <p className="text-sm text-gray-600 mb-4">{card.position}</p>
            <div className="space-y-1 text-xs text-gray-500">
              <div className="flex items-center space-x-2">
                <i className="fas fa-phone w-3"></i>
                <span>{card.phone}</span>
              </div>
              <div className="flex items-center space-x-2">
                <i className="fas fa-envelope w-3"></i>
                <span>{card.email}</span>
              </div>
            </div>
          </div>
          <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center flex-shrink-0">
            {card.avatarUrl ? (
              <img src={card.avatarUrl} alt="Avatar" className="w-full h-full rounded-full object-cover" />
            ) : (
              <i className="fas fa-user text-gray-400 text-lg"></i>
            )}
          </div>
        </div>
      </div>
    );
  }

  if (card.templateId === "minimal") {
    return (
      <div className={`w-96 h-56 bg-gray-900 rounded-xl p-6 shadow-xl ${isPublic ? "" : "transform hover:scale-105 transition-all duration-300"}`}>
        <div className="text-white h-full flex flex-col justify-between">
          <div>
            <div className="w-2 h-16 bg-accent mb-4"></div>
            <h3 className="text-xl font-bold mb-1">{fullName}</h3>
            <p className="text-sm text-gray-300 mb-4">{card.position}</p>
          </div>
          <div className="space-y-1 text-xs text-gray-400">
            <div className="flex items-center space-x-2">
              <i className="fas fa-phone w-3"></i>
              <span>{card.phone}</span>
            </div>
            <div className="flex items-center space-x-2">
              <i className="fas fa-envelope w-3"></i>
              <span>{card.email}</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (card.templateId === "creative") {
    return (
      <div 
        className={`w-96 h-56 rounded-xl p-6 shadow-xl relative overflow-hidden ${isPublic ? "" : "transform hover:scale-105 transition-all duration-300"}`}
        style={getBackgroundStyle()}
      >
        <div className="absolute -top-10 -right-10 w-32 h-32 bg-white bg-opacity-10 rounded-full"></div>
        <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-white bg-opacity-5 rounded-full"></div>
        <div className="relative z-10 h-full flex flex-col justify-between">
          <div className="flex items-start justify-between">
            <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center">
              {card.avatarUrl ? (
                <img src={card.avatarUrl} alt="Avatar" className="w-full h-full rounded-lg object-cover" />
              ) : (
                <i className="fas fa-palette text-pink-500"></i>
              )}
            </div>
          </div>
          <div className="text-white">
            <h3 className="text-xl font-bold mb-1">{fullName}</h3>
            <p className="text-sm opacity-90 mb-3">{card.position}</p>
            <div className="space-y-1 text-xs">
              <div className="flex items-center space-x-2">
                <i className="fas fa-phone w-3"></i>
                <span>{card.phone}</span>
              </div>
              <div className="flex items-center space-x-2">
                <i className="fas fa-envelope w-3"></i>
                <span>{card.email}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Default modern template
  return (
    <div 
      className={`w-96 h-56 rounded-xl p-6 shadow-xl relative overflow-hidden ${isPublic ? "" : "transform hover:scale-105 transition-all duration-300"}`}
      style={getBackgroundStyle()}
    >
      <div className="absolute top-4 right-4">
        <div className="w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
          {card.avatarUrl ? (
            <img src={card.avatarUrl} alt="Avatar" className="w-full h-full rounded-full object-cover" />
          ) : (
            <i className={`fas fa-user ${getTextColor()} text-xl`}></i>
          )}
        </div>
      </div>
      
      <div className={`absolute bottom-6 left-6 ${getTextColor()} max-w-xs`}>
        <h3 className="text-xl font-bold mb-1">{fullName}</h3>
        <p className="text-sm opacity-90 mb-3">{card.position}</p>
        <div className="space-y-1 text-xs">
          <div className="flex items-center space-x-2">
            <i className="fas fa-phone w-3"></i>
            <span>{card.phone}</span>
          </div>
          <div className="flex items-center space-x-2">
            <i className="fas fa-envelope w-3"></i>
            <span>{card.email}</span>
          </div>
        </div>
      </div>
      
      {/* Decorative elements */}
      <div className="absolute -top-8 -right-8 w-24 h-24 bg-white bg-opacity-10 rounded-full"></div>
      <div className="absolute -bottom-12 -left-8 w-32 h-32 bg-white bg-opacity-5 rounded-full"></div>
    </div>
  );
}
