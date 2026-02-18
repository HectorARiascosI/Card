"use client";

import { useState } from "react";

export default function Home() {
  const [favorites, setFavorites] = useState<{ [key: number]: boolean }>({});

  const toggleFavorite = (index: number) => {
    setFavorites((prev) => ({ ...prev, [index]: !prev[index] }));
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100 p-8">
      <div className="flex flex-wrap gap-8 justify-center">

        {/* Card 1 - Paris */}
        <div className="w-80 h-[600px] rounded-3xl border-4 border-white shadow-lg overflow-hidden relative bg-white">
          <img
            src="https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=600&q=80"
            alt="Paris"
            className="w-full h-full object-cover absolute inset-0"
          />

          {/* Gradiente / Blur */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-transparent"></div>

          {/* Icono favorito */}
          <button
            onClick={() => toggleFavorite(0)}
            className="absolute top-4 right-4 p-2 rounded-full bg-white/30 hover:bg-white/50 transition"
            aria-label="Toggle favorite"
          >
            <svg
              className={`w-8 h-8 ${favorites[0] ? "text-red-500" : "text-white"} opacity-70`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
              />
            </svg>
          </button>

          {/* Contenido inferior */}
          <div className="absolute bottom-0 left-0 right-0 p-6">
            <h2 className="text-white text-4xl font-bold mb-1">Paris</h2>
            <p className="text-white text-lg opacity-80 mb-4">Economy</p>

            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center gap-2">
                <svg
                  className="w-5 h-5 text-white opacity-70"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                  />
                </svg>
                <span className="text-white text-lg">from $180</span>
              </div>
              <div className="flex items-center gap-2">
                <svg
                  className="w-5 h-5 text-white opacity-70"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
                  />
                </svg>
                <span className="text-white text-lg">CDG</span>
              </div>
            </div>

            <button className="w-full bg-white text-gray-800 py-3 rounded-full text-lg font-medium hover:bg-gray-100 transition">
              Search flight
            </button>
          </div>
        </div>

        {/* Card 2 - Tokyo */}
        <div className="w-80 h-[600px] rounded-3xl border-4 border-white shadow-lg overflow-hidden flex flex-col bg-white">
          <div className="flex-1 p-4">
            <img
              src="https://images.pexels.com/photos/358482/pexels-photo-358482.jpeg?auto=compress&cs=tinysrgb&w=6000"
              alt="Tokyo"
              className="w-full h-full object-cover rounded-3xl"
            />
          </div>

          <div className="px-6 pb-6">
            <h2 className="text-gray-900 text-4xl font-bold mb-1">Tokyo</h2>
            <p className="text-gray-400 text-lg mb-5">Premium economy</p>

            <div className="flex items-center gap-4 mb-5">
              <div className="flex items-center gap-2">
                <svg
                  className="w-5 h-5 text-gray-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                  />
                </svg>
                <span className="text-gray-700 text-lg">from $350</span>
              </div>
              <div className="flex items-center gap-2">
                <svg
                  className="w-5 h-5 text-gray-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
                  />
                </svg>
                <span className="text-gray-700 text-lg">HND</span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button className="flex-1 bg-black text-white py-3 rounded-full text-lg font-medium hover:bg-gray-800 transition">
                Search flight
              </button>
              <button
                onClick={() => toggleFavorite(1)}
                className="w-12 h-12 flex items-center justify-center rounded-full border-2 border-pink-200 hover:bg-pink-50 transition"
              >
                <svg
                  className={`w-6 h-6 ${favorites[1] ? "text-red-500" : "text-pink-400"}`}
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path>
                </svg>
              </button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
