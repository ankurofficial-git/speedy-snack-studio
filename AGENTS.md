<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

## Recipe data

- All ingredients, appliances and recipes live in `src/data/recipes.ts`. A new ingredient must be added to the `Ingredient` union, `INGREDIENTS`, and exactly one `INGREDIENT_GROUPS` entry — the picker renders groups, not the flat list.
- Every ingredient must appear in at least one recipe so selecting it alone can never return an empty result set.

## AI suggestions

- Validate generated recipes with the shared pure validator before returning them; this prevents the model from silently dropping selected ingredients or adding unavailable ones.
- Invalidate in-flight AI requests immediately when selections change so results always correspond to the current picker state.
