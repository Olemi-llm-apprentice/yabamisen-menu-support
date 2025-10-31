import { useState } from "react";
import { MenuItem, MenuCategory, categories } from "@/data/menu";
import { MenuCard } from "./MenuCard";

interface MenuListProps {
  items: MenuItem[];
}

export function MenuList({ items }: MenuListProps) {
  const [selectedCategory, setSelectedCategory] = useState<MenuCategory | "all">("all");
  const [showRecommendOnly, setShowRecommendOnly] = useState(false);

  const filteredItems = items.filter((item) => {
    const categoryMatch = selectedCategory === "all" || item.category === selectedCategory;
    const recommendMatch = !showRecommendOnly || item.recommend;
    return categoryMatch && recommendMatch;
  });

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-2xl font-bold mb-6 text-red-600">📋 メニュー一覧</h2>

      {/* Filters */}
      <div className="mb-6 space-y-4">
        <div>
          <label className="block text-sm font-semibold mb-2 text-gray-700">
            カテゴリー:
          </label>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setSelectedCategory("all")}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                selectedCategory === "all"
                  ? "bg-red-600 text-white"
                  : "bg-gray-200 text-gray-700 hover:bg-gray-300"
              }`}
            >
              すべて
            </button>
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  selectedCategory === category
                    ? "bg-red-600 text-white"
                    : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center">
          <input
            type="checkbox"
            id="recommend-only"
            checked={showRecommendOnly}
            onChange={(e) => setShowRecommendOnly(e.target.checked)}
            className="w-4 h-4 text-red-600 border-gray-300 rounded focus:ring-red-500"
          />
          <label
            htmlFor="recommend-only"
            className="ml-2 text-sm font-medium text-gray-700"
          >
            おすすめのみ表示
          </label>
        </div>
      </div>

      {/* Menu Items */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredItems.map((item) => (
          <MenuCard key={item.id} item={item} />
        ))}
      </div>

      {filteredItems.length === 0 && (
        <p className="text-center text-gray-500 py-8">
          該当するメニューが見つかりませんでした。
        </p>
      )}
    </div>
  );
}
