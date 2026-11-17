import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Clock, Flame, ChefHat, Check, X, Globe, Loader2, Sparkles, LogIn, LogOut, UserRound } from "lucide-react";
import { generateAiRecipes, type AiRecipe } from "@/lib/ai-recipes.functions";
import heroImg from "@/assets/hero.jpg";
import { useAuth } from "@/components/auth-provider";
import {
  APPLIANCES,
  INGREDIENT_GROUPS,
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
  const { user, displayName, signOut } = useAuth();
  const [ingredients, setIngredients] = useState<Ingredient[]>([]);
  const [appliance, setAppliance] = useState<Appliance | null>(null);
  const [aiRecipes, setAiRecipes] = useState<AiRecipe[]>([]);
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState<string | null>(null);
  const reqId = useRef(0);

  const matches = useMemo(() => {
    if (!appliance) return [];
    return RECIPES.filter(
      (r) =>
        r.appliance === appliance &&
        r.ingredients.every((ing) => ingredients.includes(ing)),
    );
  }, [ingredients, appliance]);

  const fetchAi = async (ings: Ingredient[], app: Appliance) => {
    const id = ++reqId.current;
    setAiLoading(true);
    setAiError(null);
    try {
      const res = await generateAiRecipes({ data: { ingredients: ings, appliance: app } });
      if (id !== reqId.current) return;
      setAiRecipes(res.recipes);
      if (res.error) setAiError(res.error);
    } catch {
      if (id === reqId.current) setAiError("Couldn't reach the AI chef — try again.");
    } finally {
      if (id === reqId.current) setAiLoading(false);
    }
  };

  // Auto-fetch world recipes when no saved recipe matches (debounced).
  useEffect(() => {
    // Invalidate immediately so older results cannot overwrite a new selection.
    reqId.current++;
    setAiRecipes([]);
    setAiError(null);
    setAiLoading(false);
    if (!appliance || ingredients.length === 0 || matches.length > 0) {
      return;
    }
    const t = setTimeout(() => fetchAi(ingredients, appliance), 1200);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ingredients, appliance, matches.length]);

  return (
    <div className="min-h-screen bg-background">
      <nav className="mx-auto flex max-w-5xl items-center justify-end gap-3 px-6 pt-5" aria-label="Account">
        {user ? (
          <>
            <span className="inline-flex max-w-56 items-center gap-2 truncate text-sm text-muted-foreground">
              <UserRound className="h-4 w-4 shrink-0" />
              <span className="truncate">{displayName || user.email || "Signed in"}</span>
            </span>
            <button
              type="button"
              onClick={() => void signOut().catch(() => undefined)}
              className="inline-flex items-center gap-2 rounded-md border border-border px-3 py-2 text-sm font-medium text-foreground transition-colors hover:bg-secondary"
            >
              <LogOut className="h-4 w-4" /> Sign out
            </button>
          </>
        ) : (
          <Link
            to="/auth"
            className="inline-flex items-center gap-2 rounded-md border border-border px-3 py-2 text-sm font-medium text-foreground transition-colors hover:bg-secondary"
          >
            <LogIn className="h-4 w-4" /> Sign in
          </Link>
        )}
      </nav>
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
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-xl font-semibold text-card-foreground">
              1. What ingredients do you have?
            </h2>
            <div className="flex items-center gap-3">
              <span className="text-xs font-medium text-muted-foreground">
                {ingredients.length} selected
              </span>
              {ingredients.length > 0 && (
                <button
                  onClick={() => setIngredients([])}
                  className="inline-flex items-center gap-1 rounded-full border border-border px-3 py-1 text-xs font-medium text-muted-foreground transition-colors hover:border-primary hover:text-foreground"
                >
                  <X className="h-3 w-3" /> Clear
                </button>
              )}
            </div>
          </div>

          <div className="mt-5 space-y-6">
            {INGREDIENT_GROUPS.map((group) => (
              <div key={group.label}>
                <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  {group.label}
                </h3>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {group.items.map((opt) => {
                    const selected = ingredients.includes(opt.name);
                    return (
                      <button
                        key={opt.name}
                        onClick={() => setIngredients((l) => toggle(l, opt.name))}
                        className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors ${
                          selected
                            ? "chip-selected"
                            : "border-border bg-secondary text-secondary-foreground hover:border-primary"
                        }`}
                      >
                        <span aria-hidden="true">{opt.emoji}</span>
                        {opt.name}
                        {selected && <Check className="h-3.5 w-3.5" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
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
                : ingredients.length > 0
                  ? "No saved recipe — finding dishes from around the world…"
                  : "No recipes yet — add more ingredients!"
              : "Pick an appliance to see what you can cook"}
          </h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {matches.map((r) => (
              <RecipeCard key={r.id} recipe={r} />
            ))}
          </div>
        </section>

        {appliance && ingredients.length > 0 && (
          <section className="mt-12">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="flex items-center gap-2 text-2xl font-bold text-foreground">
                <Globe className="h-6 w-6 text-primary" /> World kitchen ideas
              </h2>
              <button
                onClick={() => fetchAi(ingredients, appliance)}
                disabled={aiLoading}
                className="chip-selected inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium disabled:opacity-60"
              >
                {aiLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
                {aiLoading ? "Cooking up ideas…" : aiRecipes.length ? "More ideas" : "Find with AI"}
              </button>
            </div>
            {aiError && <p className="mt-4 text-sm text-destructive">{aiError}</p>}
            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {aiRecipes.map((r, i) => (
                <RecipeCard
                  key={`${r.name}-${i}`}
                  recipe={{
                    id: `ai-${i}-${r.name}`,
                    name: r.name,
                    emoji: r.emoji,
                    description: `${r.cuisine} · ${r.description}`,
                    ingredients: r.ingredients as Ingredient[],
                    appliance,
                    prepMinutes: Math.round(r.prepMinutes),
                    calories: Math.round(r.calories),
                    steps: r.steps,
                  }}
                />
              ))}
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
