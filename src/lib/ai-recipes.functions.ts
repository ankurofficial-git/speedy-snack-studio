import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

export interface AiRecipe {
  name: string;
  emoji: string;
  cuisine: string;
  description: string;
  ingredients: string[];
  prepMinutes: number;
  calories: number;
  steps: string[];
}

const schema = {
  type: "object",
  additionalProperties: false,
  required: ["recipes"],
  properties: {
    recipes: {
      type: "array",
      items: {
        type: "object",
        additionalProperties: false,
        required: ["name", "emoji", "cuisine", "description", "ingredients", "prepMinutes", "calories", "steps"],
        properties: {
          name: { type: "string" },
          emoji: { type: "string" },
          cuisine: { type: "string" },
          description: { type: "string" },
          ingredients: { type: "array", items: { type: "string" } },
          prepMinutes: { type: "number" },
          calories: { type: "number" },
          steps: { type: "array", items: { type: "string" } },
        },
      },
    },
  },
};

export const generateAiRecipes = createServerFn({ method: "POST" })
  .inputValidator((d) =>
    z.object({ ingredients: z.array(z.string()).min(1).max(40), appliance: z.string().min(1).max(40) }).parse(d),
  )
  .handler(async ({ data }): Promise<{ recipes: AiRecipe[]; error?: string }> => {
    const key = process.env["LOVABLE_API_KEY"];
    if (!key) return { recipes: [], error: "AI is not configured." };

    const prompt = `Available ingredients: ${data.ingredients.join(", ")}.
Only appliance: ${data.appliance}.
Suggest 3 real dishes from cuisines around the world that a student can make in about 5 minutes (max 10) using ONLY a subset of these ingredients (water, salt, oil and butter are allowed). Each must use at least 2 of the listed ingredients and only the given appliance. Give 3-6 short steps, an emoji, cuisine/origin, realistic prep minutes and calorie estimate per serving. In "ingredients" list only items from the available list.`;

    const res = await fetch("https://ai.gateway.lovable.dev/v1/responses", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${key}`,
        "X-Lovable-AIG-SDK": "fetch",
      },
      body: JSON.stringify({
        model: "openai/gpt-6-astra",
        stream: true,
        store: false,
        reasoning: { effort: "low" },
        instructions: "You are a creative dorm-cooking chef. Never invent ingredients beyond those given.",
        input: prompt,
        text: { format: { type: "json_schema", name: "recipes", strict: true, schema } },
      }),
    });

    if (!res.ok || !res.body) {
      if (res.status === 429) return { recipes: [], error: "Too many requests — try again in a moment." };
      if (res.status === 402) return { recipes: [], error: "AI credits are used up for this workspace." };
      return { recipes: [], error: `AI request failed (${res.status}).` };
    }

    const reader = res.body.getReader();
    const dec = new TextDecoder();
    let buf = "";
    let text = "";
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      buf += dec.decode(value, { stream: true });
      let i;
      while ((i = buf.indexOf("\n")) >= 0) {
        const line = buf.slice(0, i).trim();
        buf = buf.slice(i + 1);
        if (!line.startsWith("data:")) continue;
        const payload = line.slice(5).trim();
        if (!payload || payload === "[DONE]") continue;
        try {
          const ev = JSON.parse(payload);
          if (ev.type === "response.output_text.delta") text += ev.delta;
        } catch {
          /* partial */
        }
      }
    }

    try {
      const parsed = JSON.parse(text) as { recipes: AiRecipe[] };
      return { recipes: (parsed.recipes ?? []).slice(0, 5) };
    } catch {
      return { recipes: [], error: "AI returned an unreadable answer — try again." };
    }
  });
