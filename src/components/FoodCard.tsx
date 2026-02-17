import { ScoredFood } from "@/lib/recommend";

const SPICE_ICONS = ["", "🌶️", "🌶️🌶️", "🌶️🌶️🌶️"];

interface Props {
  food: ScoredFood;
}

export default function FoodCard({ food }: Props) {
  const matchColor =
    food.matchScore >= 80
      ? "bg-green-100 text-green-700"
      : food.matchScore >= 50
      ? "bg-yellow-100 text-yellow-700"
      : "bg-red-100 text-red-700";

  return (
    <article className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow flex flex-col">
      {/* Emoji hero */}
      <div className="bg-gradient-to-br from-orange-50 to-amber-50 flex items-center justify-center text-6xl py-8">
        {food.image}
      </div>

      <div className="p-5 flex flex-col flex-1 gap-3">
        {/* Header row */}
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-semibold text-gray-900 text-base leading-tight">
            {food.name}
          </h3>
          <span
            className={`shrink-0 text-xs font-bold px-2 py-0.5 rounded-full ${matchColor}`}
          >
            {food.matchScore}%
          </span>
        </div>

        <p className="text-sm text-gray-500 leading-relaxed line-clamp-2">
          {food.description}
        </p>

        {/* Meta chips */}
        <div className="flex flex-wrap gap-1.5">
          <Chip>{food.cuisine}</Chip>
          {food.mealTypes.map((m) => (
            <Chip key={m} variant="secondary">
              {m}
            </Chip>
          ))}
        </div>

        {/* Dietary tags */}
        {food.dietaryTags.length > 0 && (
          <div className="flex flex-wrap gap-1">
            {food.dietaryTags.map((t) => (
              <span
                key={t}
                className="text-xs bg-green-50 text-green-700 rounded-full px-2 py-0.5 capitalize"
              >
                {t}
              </span>
            ))}
          </div>
        )}

        {/* Stats row */}
        <div className="mt-auto pt-2 border-t border-gray-50 flex items-center justify-between text-sm text-gray-500">
          <span className="flex items-center gap-1">
            <span className="text-yellow-400">★</span>
            <span className="font-medium text-gray-700">{food.rating}</span>
          </span>
          <span>{food.calories} kcal</span>
          <span>⏱ {food.prepTimeMinutes} min</span>
          <span>{SPICE_ICONS[food.spiceLevel] || "—"}</span>
        </div>
      </div>
    </article>
  );
}

function Chip({
  children,
  variant = "primary",
}: {
  children: React.ReactNode;
  variant?: "primary" | "secondary";
}) {
  return (
    <span
      className={`text-xs font-medium rounded-full px-2.5 py-0.5 capitalize ${
        variant === "primary"
          ? "bg-orange-100 text-orange-700"
          : "bg-gray-100 text-gray-600"
      }`}
    >
      {children}
    </span>
  );
}
