# Speedy Snack Studio

"Build a web app called 'DormBites' that suggests quick 5-minute recipes based strictly on available ingredients. Include a multi-select tag picker for basic food items (Bread, Eggs, Maggi, Cheese, Potatoes, Milk, Spices) and a selector for appliances (Microwave, Electric Kettle, Stove). Generate step-by-step micro-recipes with prep time, calorie estimate, and clean modern card UI."

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://speedy-snack-studio.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/021146c6-ea95-46e0-93d9-7617f3e4b05f).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Run it in VS Code

You need Node.js 20 or newer — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating) or from [nodejs.org](https://nodejs.org).

1. Unzip the project, then open the folder in VS Code (**File → Open Folder**).
2. Open the terminal inside VS Code (`` Ctrl+` `` on Windows/Linux, `` Cmd+` `` on macOS) and run:

   ```sh
   npm install
   npm run dev
   ```

3. Open the address the terminal prints (usually http://localhost:5173) in your browser.

Prefer [Bun](https://bun.sh)? Run `bun install` then `bun run dev` — `bun.lock` pins the same versions.

Other useful commands:

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the app locally with hot reload |
| `npm run build` | Production build into `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm test` | Run the test suite |
| `npm run lint` | Check code style |
| `npm run format` | Format the code with Prettier |

### Notes

- The 41 saved recipes and the whole ingredient/appliance picker work completely offline — no accounts, no API keys.
- **World kitchen ideas** (the AI button) calls the Lovable AI Gateway and needs a key. Start the app with `LOVABLE_API_KEY=your-key npm run dev`; without one, that section reports "AI is not configured" and everything else still works.
- No database or login is used, so nothing is stored between visits.
