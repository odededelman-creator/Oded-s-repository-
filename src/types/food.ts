export type DietaryTag =
  | "vegetarian"
  | "vegan"
  | "gluten-free"
  | "dairy-free"
  | "keto"
  | "paleo"
  | "halal"
  | "kosher";

export type Cuisine =
  | "Italian"
  | "Japanese"
  | "Mexican"
  | "Indian"
  | "Chinese"
  | "Mediterranean"
  | "American"
  | "Thai"
  | "French"
  | "Greek";

export type MealType = "breakfast" | "lunch" | "dinner" | "snack" | "dessert";

export interface Food {
  id: string;
  name: string;
  description: string;
  cuisine: Cuisine;
  mealTypes: MealType[];
  dietaryTags: DietaryTag[];
  ingredients: string[];
  prepTimeMinutes: number;
  calories: number;
  rating: number;
  image: string;
  spiceLevel: 0 | 1 | 2 | 3;
}

export interface UserPreferences {
  cuisines: Cuisine[];
  mealType: MealType | null;
  dietaryTags: DietaryTag[];
  maxCalories: number | null;
  maxPrepTime: number | null;
  maxSpiceLevel: 0 | 1 | 2 | 3;
}
