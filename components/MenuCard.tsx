import { MenuItem } from "@/data/menu";

interface MenuCardProps {
  item: MenuItem;
}

export function MenuCard({ item }: MenuCardProps) {
  const defaultImage = '/images/menu/placeholder.jpg';
  
  const getSpicyLevelEmoji = (level: number) => {
    if (level === 0) return "⚪";
    if (level === 1) return "🌶️";
    if (level === 2) return "🌶️🌶️";
    if (level === 3) return "🌶️🌶️🌶️";
    if (level === 4) return "🌶️🌶️🌶️🌶️";
    return "🌶️🌶️🌶️🌶️🌶️";
  };

  const getSpicyLevelText = (level: number) => {
    if (level === 0) return "辛くない";
    if (level === 1) return "ちょい辛";
    if (level === 2) return "中辛";
    if (level === 3) return "辛口";
    if (level === 4) return "激辛";
    return "超激辛";
  };

  return (
    <div className="border border-gray-200 rounded-lg p-4 hover:shadow-lg transition-shadow bg-white relative">
      {item.recommend && (
        <div className="absolute top-2 right-2 bg-red-600 text-white text-xs font-bold px-2 py-1 rounded">
          おすすめ
        </div>
      )}

      {item.imageUrl && (
        <div className="mb-3 w-full h-48 overflow-hidden rounded-lg bg-gray-100">
          <img
            src={item.imageUrl || defaultImage}
            alt={item.name}
            className="w-full h-full object-cover"
            onError={(e) => {
              const target = e.target as HTMLImageElement;
              target.src = defaultImage;
            }}
          />
        </div>
      )}

      <div className="mb-3">
        <h3 className="text-lg font-bold text-gray-800">{item.name}</h3>
        <p className="text-sm text-gray-500">{item.nameEn}</p>
      </div>

      <div className="flex items-center justify-between mb-3">
        <span className="text-2xl font-bold text-red-600">¥{item.price}</span>
        <span className="text-xs bg-gray-100 px-2 py-1 rounded">
          {item.category}
        </span>
      </div>

      <p className="text-sm text-gray-600 mb-3 line-clamp-3">{item.description}</p>

      <div className="flex items-center mb-3">
        <span className="text-sm font-semibold mr-2">辛さ:</span>
        <span className="text-sm mr-1">{getSpicyLevelEmoji(item.spicyLevel)}</span>
        <span className="text-xs text-gray-600">{getSpicyLevelText(item.spicyLevel)}</span>
      </div>

      <div className="flex flex-wrap gap-1">
        {item.tags.map((tag, index) => (
          <span
            key={index}
            className="text-xs bg-orange-100 text-orange-700 px-2 py-1 rounded-full"
          >
            #{tag}
          </span>
        ))}
      </div>
    </div>
  );
}
