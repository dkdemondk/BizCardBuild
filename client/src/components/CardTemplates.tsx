interface CardTemplatesProps {
  selectedTemplate: string;
  onTemplateSelect: (templateId: string) => void;
}

export function CardTemplates({ selectedTemplate, onTemplateSelect }: CardTemplatesProps) {
  const templates = [
    { id: "modern", name: "Современный", gradient: "from-blue-500 to-purple-600" },
    { id: "classic", name: "Классический", style: "bg-white border-2 border-gray-200" },
    { id: "creative", name: "Креативный", gradient: "from-pink-400 to-red-500" },
    { id: "minimal", name: "Минималистичный", style: "bg-gray-900" }
  ];

  return (
    <div className="grid grid-cols-2 gap-3">
      {templates.map((template) => (
        <div
          key={template.id}
          className={`aspect-video rounded-lg cursor-pointer border-2 transition-colors ${
            selectedTemplate === template.id ? "border-primary" : "border-gray-200 hover:border-primary"
          } ${template.gradient ? `bg-gradient-to-br ${template.gradient}` : template.style}`}
          onClick={() => onTemplateSelect(template.id)}
          data-testid={`template-select-${template.id}`}
        >
          <div className="w-full h-full flex items-center justify-center">
            {template.id === "modern" && (
              <div className="text-white text-center">
                <div className="w-4 h-4 bg-white bg-opacity-30 rounded-full mx-auto mb-1"></div>
                <div className="text-xs font-medium">Modern</div>
              </div>
            )}
            {template.id === "classic" && (
              <div className="text-gray-700 text-center">
                <div className="w-4 h-4 bg-gray-300 rounded-full mx-auto mb-1"></div>
                <div className="text-xs font-medium">Classic</div>
              </div>
            )}
            {template.id === "creative" && (
              <div className="text-white text-center">
                <div className="w-4 h-4 bg-white rounded mx-auto mb-1"></div>
                <div className="text-xs font-medium">Creative</div>
              </div>
            )}
            {template.id === "minimal" && (
              <div className="text-white text-center">
                <div className="w-1 h-4 bg-accent mx-auto mb-1"></div>
                <div className="text-xs font-medium">Minimal</div>
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
