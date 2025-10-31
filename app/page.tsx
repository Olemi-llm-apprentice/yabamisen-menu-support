"use client";

import { useState } from "react";
import { MenuList } from "@/components/MenuList";
import { ChatInterface } from "@/components/ChatInterface";
import { RestaurantInfo } from "@/components/RestaurantInfo";
import { menuData, restaurantInfo } from "@/data/menu";

export default function Home() {
  const [showChat, setShowChat] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-b from-red-50 to-orange-50">
      {/* Header */}
      <header className="bg-red-600 text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <h1 className="text-3xl md:text-4xl font-bold text-center">
            🔥 {restaurantInfo.name}
          </h1>
          <p className="text-center mt-2 text-red-100">
            {restaurantInfo.description}
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Restaurant Info */}
        <RestaurantInfo info={restaurantInfo} />

        {/* CTA Buttons */}
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <button
            onClick={() => setShowChat(true)}
            className="flex-1 bg-red-600 hover:bg-red-700 text-white font-bold py-4 px-6 rounded-lg shadow-lg transition-all transform hover:scale-105"
          >
            🤖 AIにおすすめを聞く
          </button>
          <button
            onClick={() => {
              const menuSection = document.getElementById("menu");
              menuSection?.scrollIntoView({ behavior: "smooth" });
            }}
            className="flex-1 bg-orange-500 hover:bg-orange-600 text-white font-bold py-4 px-6 rounded-lg shadow-lg transition-all transform hover:scale-105"
          >
            📋 メニュー一覧を見る
          </button>
        </div>

        {/* Chat Interface */}
        {showChat && (
          <div className="mb-8">
            <ChatInterface onClose={() => setShowChat(false)} />
          </div>
        )}

        {/* Menu List */}
        <div id="menu">
          <MenuList items={menuData} />
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-6 mt-12">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-sm">
            {restaurantInfo.name} - {restaurantInfo.location}
          </p>
          <p className="text-xs text-gray-400 mt-2">
            営業時間: ランチ {restaurantInfo.hours.lunch} / ディナー{" "}
            {restaurantInfo.hours.dinner}
          </p>
        </div>
      </footer>
    </div>
  );
}
