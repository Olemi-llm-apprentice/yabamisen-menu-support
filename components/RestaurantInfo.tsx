interface RestaurantInfoProps {
  info: {
    name: string;
    location: string;
    openDate: string;
    hours: {
      lunch: string;
      dinner: string;
    };
    features: string[];
    warnings: string[];
  };
}

export function RestaurantInfo({ info }: RestaurantInfoProps) {
  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-8">
      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <h2 className="text-xl font-bold mb-3 text-red-600">📍 店舗情報</h2>
          <div className="space-y-2 text-gray-700">
            <p>
              <span className="font-semibold">住所:</span> {info.location}
            </p>
            <p>
              <span className="font-semibold">オープン日:</span> {info.openDate}
            </p>
            <p>
              <span className="font-semibold">営業時間:</span>
            </p>
            <p className="pl-4">ランチ: {info.hours.lunch}</p>
            <p className="pl-4">ディナー: {info.hours.dinner}</p>
          </div>
        </div>

        <div>
          <h2 className="text-xl font-bold mb-3 text-red-600">✨ 特徴</h2>
          <ul className="space-y-2 text-gray-700">
            {info.features.map((feature, index) => (
              <li key={index} className="flex items-start">
                <span className="text-red-500 mr-2">•</span>
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-6 bg-yellow-50 border-l-4 border-yellow-400 p-4">
        <h3 className="font-bold text-yellow-800 mb-2">⚠️ ご注意</h3>
        <ul className="space-y-1 text-sm text-yellow-700">
          {info.warnings.map((warning, index) => (
            <li key={index} className="flex items-start">
              <span className="mr-2">•</span>
              <span>{warning}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
