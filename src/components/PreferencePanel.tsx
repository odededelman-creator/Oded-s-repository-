"use client";

import { Cuisine, DietaryTag, MealType, UserPreferences } from "@/types/food";

const CUISINES: Cuisine[] = [
  "Italian", "Japanese", "Mexican", "Indian", "Chinese",
  "Mediterranean", "American", "Thai", "French", "Greek",
];

const MEAL_TYPES: MealType[] = ["breakfast", "lunch", "dinner", "snack", "dessert"];

const DIETARY_TAGS: DietaryTag[] = [
  "vegetarian", "vegan", "gluten-free", "dairy-free", "keto", "paleo", "halal", "kosher",
];

const SPICE_LABELS = ["No spice", "Mild", "Medium", "Hot"];

interface Props {
  prefs: UserPreferences;
  onChange: (prefs: UserPreferences) => void;
}

export default function PreferencePanel({ prefs, onChange }: Props) {
  function toggleCuisine(c: Cuisine) {
    const next = prefs.cuisines.includes(c)
      ? prefs.cuisines.filter((x) => x !== c)
      : [...prefs.cuisines, c];
    onChange({ ...prefs, cuisines: next });
  }

  function toggleDietaryTag(t: DietaryTag) {
    const next = prefs.dietaryTags.includes(t)
      ? prefs.dietaryTags.filter((x) => x !== t)
      : [...prefs.dietaryTags, t];
    onChange({ ...prefs, dietaryTags: next });
  }

  return (
    <aside className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 space-y-6">
      <h2 className="text-lg font-semibold text-gray-800">Your Preferences</h2>

      {/* Meal Type */}
      <div>
        <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wide mb-2">
          Meal Type
        </h3>
        <div className="flex flex-wrap gap-2">
          {MEAL_TYPES.map((m) => (
            <button
              key={m}
              onClick={() =>
                onChange({ ...prefs, mealType: prefs.mealType === m ? null : m })
              }
              className={`px-3 py-1.5 rounded-full text-sm font-medium capitalize transition-colors ${
                prefs.mealType === m
                  ? "bg-orange-500 text-white"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              {m}
            </button>
          ))}
        </div>
      </div>

      {/* Cuisines */}
      <div>
        <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wide mb-2">
          Cuisines
        </h3>
        <div className="flex flex-wrap gap-2">
          {CUISINES.map((c) => (
            <button
              key={c}
              onClick={() => toggleCuisine(c)}
              className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
                prefs.cuisines.includes(c)
                  ? "bg-orange-500 text-white"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      {/* Dietary Tags */}
      <div>
        <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wide mb-2">
          Dietary Requirements
        </h3>
        <div className="flex flex-wrap gap-2">
          {DIETARY_TAGS.map((t) => (
            <button
              key={t}
              onClick={() => toggleDietaryTag(t)}
              className={`px-3 py-1.5 rounded-full text-sm font-medium capitalize transition-colors ${
                prefs.dietaryTags.includes(t)
                  ? "bg-green-500 text-white"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* Spice Level */}
      <div>
        <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wide mb-2">
          Max Spice Level:{" "}
          <span className="text-gray-800 font-semibold">
            {SPICE_LABELS[prefs.maxSpiceLevel]}
          </span>
        </h3>
        <input
          type="range"
          min={0}
          max={3}
          value={prefs.maxSpiceLevel}
          onChange={(e) =>
            onChange({
              ...prefs,
              maxSpiceLevel: Number(e.target.value) as 0 | 1 | 2 | 3,
            })
          }
          className="w-full accent-orange-500"
        />
        <div className="flex justify-between text-xs text-gray-400 mt-1">
          {SPICE_LABELS.map((l) => (
            <span key={l}>{l}</span>
          ))}
        </div>
      </div>

      {/* Max Calories */}
      <div>
        <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wide mb-2">
          Max Calories:{" "}
          <span className="text-gray-800 font-semibold">
            {prefs.maxCalories ? `${prefs.maxCalories} kcal` : "Any"}
          </span>
        </h3>
        <input
          type="range"
          min={200}
          max={1000}
          step={50}
          value={prefs.maxCalories ?? 1000}
          onChange={(e) =>
            onChange({
              ...prefs,
              maxCalories:
                Number(e.target.value) >= 1000 ? null : Number(e.target.value),
            })
          }
          className="w-full accent-orange-500"
        />
        <div className="flex justify-between text-xs text-gray-400 mt-1">
          <span>200</span>
          <span>600</span>
          <span>Any</span>
        </div>
      </div>

      {/* Max Prep Time */}
      <div>
        <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wide mb-2">
          Max Prep Time:{" "}
          <span className="text-gray-800 font-semibold">
            {prefs.maxPrepTime ? `${prefs.maxPrepTime} min` : "Any"}
          </span>
        </h3>
        <input
          type="range"
          min={5}
          max={60}
          step={5}
          value={prefs.maxPrepTime ?? 60}
          onChange={(e) =>
            onChange({
              ...prefs,
              maxPrepTime:
                Number(e.target.value) >= 60 ? null : Number(e.target.value),
            })
          }
          className="w-full accent-orange-500"
        />
        <div className="flex justify-between text-xs text-gray-400 mt-1">
          <span>5 min</span>
          <span>30 min</span>
          <span>Any</span>
        </div>
      </div>

      {/* Reset */}
      <button
        onClick={() =>
          onChange({
            cuisines: [],
            mealType: null,
            dietaryTags: [],
            maxCalories: null,
            maxPrepTime: null,
            maxSpiceLevel: 3,
          })
        }
        className="w-full py-2 text-sm text-gray-500 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
      >
        Reset Filters
      </button>
    </aside>
  );
}
