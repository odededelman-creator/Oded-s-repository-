# FoodMatch — Food Recommendation Engine

A Next.js starter app that recommends food based on user preferences including cuisine, meal type, dietary requirements, spice tolerance, calorie limits, and prep time.

## Features

- **Preference-based scoring** — foods are ranked by how well they match your selected filters
- **Hard filters** — dietary tags, spice level, calories, and prep time act as strict requirements
- **Soft filters** — cuisine and meal type boost the score but don't exclude results entirely
- **15 sample dishes** spanning 10 cuisines with full metadata
- **Responsive layout** — sidebar + card grid, works on mobile and desktop

## Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Main page (client component, holds state)
│   └── globals.css
├── components/
│   ├── PreferencePanel.tsx  # Filter sidebar
│   ├── FoodCard.tsx         # Individual food card
│   └── RecommendationGrid.tsx
├── data/
│   └── foods.ts            # 15 sample food items
├── lib/
│   └── recommend.ts        # Scoring & recommendation logic
└── types/
    └── food.ts             # TypeScript types
```

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the app.

## Extending

- **Real API**: replace `src/data/foods.ts` with a fetch call to your backend or a food database API (e.g., Spoonacular)
- **Persistence**: save user preferences to `localStorage` or a user profile
- **Search**: add a text search bar that filters by name or ingredient
- **Detail page**: add `app/food/[id]/page.tsx` for a full recipe view
