import { Food, UserPreferences } from "@/types/food";

/**
 * Scores a food item against user preferences.
 * Returns a score from 0–100 (higher = better match).
 */
export function scoreFood(food: Food, prefs: UserPreferences): number {
  let score = 0;
  let maxScore = 0;

  // Cuisine match (30 points)
  maxScore += 30;
  if (prefs.cuisines.length === 0 || prefs.cuisines.includes(food.cuisine)) {
    score += 30;
  }

  // Meal type match (20 points)
  maxScore += 20;
  if (!prefs.mealType || food.mealTypes.includes(prefs.mealType)) {
    score += 20;
  }

  // Dietary tags match (25 points)
  maxScore += 25;
  if (prefs.dietaryTags.length === 0) {
    score += 25;
  } else {
    const matched = prefs.dietaryTags.filter((tag) =>
      food.dietaryTags.includes(tag)
    ).length;
    score += Math.round((matched / prefs.dietaryTags.length) * 25);
  }

  // Calorie filter (10 points)
  maxScore += 10;
  if (!prefs.maxCalories || food.calories <= prefs.maxCalories) {
    score += 10;
  }

  // Prep time filter (10 points)
  maxScore += 10;
  if (!prefs.maxPrepTime || food.prepTimeMinutes <= prefs.maxPrepTime) {
    score += 10;
  }

  // Spice level filter (5 points)
  maxScore += 5;
  if (food.spiceLevel <= prefs.maxSpiceLevel) {
    score += 5;
  }

  return Math.round((score / maxScore) * 100);
}

export interface ScoredFood extends Food {
  matchScore: number;
}

/**
 * Returns foods sorted by match score (descending).
 * Foods with a score of 0 on hard filters (dietary tags required but not met) are excluded.
 */
export function getRecommendations(
  foods: Food[],
  prefs: UserPreferences,
  limit = 6
): ScoredFood[] {
  return foods
    .map((food) => ({ ...food, matchScore: scoreFood(food, prefs) }))
    .filter((food) => {
      // Hard filter: must satisfy ALL required dietary tags
      if (prefs.dietaryTags.length > 0) {
        const hasAll = prefs.dietaryTags.every((tag) =>
          food.dietaryTags.includes(tag)
        );
        if (!hasAll) return false;
      }
      // Hard filter: spice level
      if (food.spiceLevel > prefs.maxSpiceLevel) return false;
      // Hard filter: calories
      if (prefs.maxCalories && food.calories > prefs.maxCalories) return false;
      // Hard filter: prep time
      if (prefs.maxPrepTime && food.prepTimeMinutes > prefs.maxPrepTime)
        return false;
      return true;
    })
    .sort((a, b) => b.matchScore - a.matchScore || b.rating - a.rating)
    .slice(0, limit);
}
