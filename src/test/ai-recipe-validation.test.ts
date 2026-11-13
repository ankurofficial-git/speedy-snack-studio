import { describe, expect, it } from "vitest";
import { validateAiRecipes } from "@/lib/ai-recipe-validation";

const dish = (ingredients: string[]) => ({
  name: "Grilled sandwich", emoji: "🥪", cuisine: "Indian", description: "A grilled sandwich.",
  ingredients, prepMinutes: 5, calories: 400, steps: ["Fill the bread and grill."],
});

describe("AI selected ingredients", () => {
  it("rejects chicken-free dishes when Chicken was selected", () => {
    const result = validateAiRecipes({ recipes: [dish(["Bread", "Cheese"])] }, ["Bread", "Cheese", "Chicken"]);
    expect(result.recipes).toEqual([]);
    expect(result.error).toContain("Chicken");
  });
  it("requires Chicken in every suggestion, not just one", () => {
    expect(validateAiRecipes({ recipes: [dish(["Chicken", "Bread"]), dish(["Bread"])] }, ["Chicken", "Bread"]).recipes).toEqual([]);
  });
  it("accepts chicken dishes using the selected ingredients", () => {
    expect(validateAiRecipes({ recipes: [dish(["Chicken", "Bread", "Cheese"])] }, ["Chicken", "Bread", "Cheese"]).recipes).toHaveLength(1);
  });
  it("rejects unavailable ingredients", () => {
    expect(validateAiRecipes({ recipes: [dish(["Chicken", "Bread", "Cheese"])] }, ["Chicken", "Bread"]).recipes).toEqual([]);
  });
  it("requires every selected ingredient to appear across the suggestions", () => {
    expect(validateAiRecipes({ recipes: [dish(["Bread"])] }, ["Bread", "Corn"]).recipes).toEqual([]);
    expect(validateAiRecipes({ recipes: [dish(["Bread"]), dish(["Corn"])] }, ["Bread", "Corn"]).recipes).toHaveLength(2);
  });
});