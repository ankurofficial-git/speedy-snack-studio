import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Clock, Flame, ChefHat, Check } from "lucide-react";
import heroImg from "@/assets/hero.jpg";
import {
  APPLIANCES,
  INGREDIENTS,
  RECIPES,
  type Appliance,
  type Ingredient,
  type Recipe,
} from "@/data/recipes";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "DormBites — 5-Minute Recipes From What You Have" },
      {
        name: "description",
        content:
          "Pick your ingredients and appliance, get instant step-by-step dorm recipes with prep time and calorie estimates.",
      },
      { property: "og:title", content: "DormBites — 5-Minute Recipes From What You Have" },
      {
        property: "og:description",
        content:
          "Pick your ingredients and appliance, get instant step-by-step dorm recipes with prep time and calorie estimates.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function toggle<T>(list: T[], item: T): T[] {
  return list.includes(item) ? list.filter((i) => i !== item) : [...list, item];
}

function RecipeCard({ recipe }: { recipe: Recipe }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="card-glow rounded-2xl border border-border bg-card p-5 transition-transform hover:-translate-y-1">
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="text-3xl">{recipe.emoji}</div>
          <h3 className="mt-2 text-lg font-semibold text-card-foreground">{recipe.name}</h3>
          <p className="mt-1 text-sm text-muted-foreground">{recipe.description}</p>
        </div>
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-2 text-xs">
        <span className="inline-flex items-center gap-1 rounded-full bg-secondary px-2.5 py-1 text-secondary-foreground">
          <Clock className="h-3 w-3" /> {recipe.prepMinutes} min
        </span>
        <span className="inline-flex items-center gap-1 rounded-full bg-secondary px-2.5 py-1 text-secondary-foreground">
          <Flame className="h-3 w-3" /> ~{recipe.calories} kcal
        </span>
        <span className="inline-flex items-center gap-1 rounded-full bg-secondary px-2.5 py-1 text-secondary-foreground">
          <ChefHat className="h-3 w-3" /> {recipe.appliance}
        </span>
      </div>
      <div className="mt-3 flex flex-wrap gap-1.5">
        {recipe.ingredients.map((ing) => (
          <span
            key={ing}
            className="rounded-full border border-border px-2 py-0.5 text-xs text-muted-foreground"
          >
            {ing}
          </span>
        ))}
      </div>
      <button
        onClick={() => setOpen((o) => !o)}
        className="mt-4 w-full rounded-xl bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
      >
        {open ? "Hide steps" : "Show steps"}
      </button>
      {open && (
        <ol className="mt-4 space-y-2.5">
          {recipe.steps.map((step, i) => (
            <li key={i} className="flex gap-3 text-sm text-card-foreground">
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                {i + 1}
              </span>
              <span className="text-muted-foreground">{step}</span>
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}

function Index() {
  const [ingredients, setIngredients] = useState<Ingredient[]>([]);
  const [appliance, setAppliance] = useState<Appliance | null>(null);

  const matches = useMemo(() => {
    if (!appliance) return [];
    return RECIPES.filter(
      (r) =>
        r.appliance === appliance &&
        r.ingredients.every((ing) => ingredients.includes(ing)),
    );
  }, [ingredients, appliance]);

  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <header className="relative overflow-hidden">
        <img
          src={heroImg}
          alt="Dorm cooking flat-lay"
          width={1536}
          height={768}
          className="absolute inset-0 h-full w-full object-cover opacity-40"
        />
        <div className="relative mx-auto max-w-5xl px-6 py-20 text-center">
          <h1 className="text-5xl font-bold tracking-tight text-foreground md:text-6xl">
            Dorm<span className="text-primary">Bites</span>
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-lg text-muted-foreground">
            Tell us what's in your dorm room. We'll tell you what to cook — in 5
            minutes or less.
          </p>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-6 pb-24">
        {/* Ingredient picker */}
        <section className="rounded-2xl border border-border bg-card p-6">
          <h2 className="text-xl font-semibold text-card-foreground">
            1. What ingredients do you have?
          </h2>
          <div className="mt-4 flex flex-wrap gap-2.5">
            {INGREDIENTS.map((ing) => {
              const selected = ingredients.includes(ing);
              return (
                <button
                  key={ing}
                  onClick={() => setIngredients((l) => toggle(l, ing))}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                    selected
                      ? "chip-selected"
                      : "border-border bg-secondary text-secondary-foreground hover:border-primary"
                  }`}
                >
                  {selected && <Check className="h-3.5 w-3.5" />}
                  {ing}
                </button>
              );
            })}
          </div>

          <h2 className="mt-8 text-xl font-semibold text-card-foreground">
            2. What's your appliance?
          </h2>
          <div className="mt-4 flex flex-wrap gap-2.5">
            {APPLIANCES.map((app) => {
              const selected = appliance === app;
              return (
                <button
                  key={app}
                  onClick={() => setAppliance(selected ? null : app)}
                  className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                    selected
                      ? "chip-selected"
                      : "border-border bg-secondary text-secondary-foreground hover:border-primary"
                  }`}
                >
                  {app}
                </button>
              );
            })}
          </div>
        </section>

        {/* Results */}
        <section className="mt-10">
          <h2 className="text-2xl font-bold text-foreground">
            {appliance
              ? matches.length > 0
                ? `You can make ${matches.length} thing${matches.length > 1 ? "s" : ""} 🎉`
                : "No recipes yet — add more ingredients!"
              : "Pick an appliance to see what you can cook"}
          </h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {matches.map((r) => (
              <RecipeCard key={r.id} recipe={r} />
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
