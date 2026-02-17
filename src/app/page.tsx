"use client";

import { useState, useMemo } from "react";
import PreferencePanel from "@/components/PreferencePanel";
import RecommendationGrid from "@/components/RecommendationGrid";
import { foods } from "@/data/foods";
import { getRecommendations } from "@/lib/recommend";
import { UserPreferences } from "@/types/food";

const DEFAULT_PREFS: UserPreferences = {
  cuisines: [],
  mealType: null,
  dietaryTags: [],
  maxCalories: null,
  maxPrepTime: null,
  maxSpiceLevel: 3,
};

export default function Home() {
  const [prefs, setPrefs] = useState<UserPreferences>(DEFAULT_PREFS);

  const recommendations = useMemo(
    () => getRecommendations(foods, prefs, 12),
    [prefs]
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-100 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center gap-3">
          <span className="text-2xl">🍽️</span>
          <div>
            <h1 className="text-xl font-bold text-gray-900 leading-tight">
              FoodMatch
            </h1>
            <p className="text-xs text-gray-400">
              Personalized food recommendations
            </p>
          </div>
        </div>
      </header>

      {/* Hero banner */}
      <section className="bg-gradient-to-br from-orange-500 to-amber-400 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center">
          <h2 className="text-3xl sm:text-4xl font-extrabold mb-3">
            What are you craving today?
          </h2>
          <p className="text-orange-100 text-lg max-w-xl mx-auto">
            Set your dietary preferences, cuisine tastes, and meal type to get
            personalized food recommendations.
          </p>
        </div>
      </section>

      {/* Main layout */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar */}
          <div className="w-full lg:w-72 shrink-0">
            <PreferencePanel prefs={prefs} onChange={setPrefs} />
          </div>

          {/* Results */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-semibold text-gray-800">
                {recommendations.length > 0
                  ? `${recommendations.length} recommendation${recommendations.length !== 1 ? "s" : ""}`
                  : "No recommendations"}
              </h2>
              {recommendations.length > 0 && (
                <p className="text-sm text-gray-400">Sorted by best match</p>
              )}
            </div>
            <RecommendationGrid foods={recommendations} />
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="mt-16 py-8 border-t border-gray-100 text-center text-sm text-gray-400">
        FoodMatch — a Next.js food recommendation engine starter
      </footer>
    </div>
  );
}
