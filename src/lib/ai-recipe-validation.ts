import { z } from "zod";

const recipeSchema = z.object({
  name: z.string().min(1),
  emoji: z.string(),
  cuisine: z.string(),
  description: z.string().min(1),
  ingredients: z.array(z.string()).min(1),
  prepMinutes: z.number().positive(),
  calories: z.number().nonnegative(),
  steps: z.array(z.string().min(1)).min(1),
});

export type AiRecipe = z.infer<typeof recipeSchema>;

export function validateAiRecipes(value: unknown, selected: string[]): { recipes: AiRecipe[]; error?: string } {
  const parsed = z.object({ recipes: z.array(recipeSchema).min(1).max(3) }).safeParse(value);
  if (!parsed.success) return { recipes: [], error: "AI returned an unreadable answer — try again." };

  const allowed = new Set(selected);
  const recipes = parsed.data.recipes;
  if (recipes.some((recipe) => recipe.ingredients.some((ingredient) => !allowed.has(ingredient)))) {
    return { recipes: [], error: "AI added ingredients you haven't selected — try again." };
  }
  // Selected chicken is the main ingredient, not an optional pantry item.
  if (allowed.has("Chicken") && recipes.some((recipe) => !recipe.ingredients.includes("Chicken"))) {
    return { recipes: [], error: "AI left out Chicken — try again for chicken dishes." };
  }
  const used = new Set(recipes.flatMap((recipe) => recipe.ingredients));
  const missing = selected.filter((ingredient) => !used.has(ingredient));
  if (missing.length) {
    return { recipes: [], error: `AI left out ${missing.join(", ")} — try again or select fewer ingredients.` };
  }
  return { recipes };
}