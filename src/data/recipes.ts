export type Ingredient =
  | "Bread"
  | "Eggs"
  | "Maggi"
  | "Cheese"
  | "Potatoes"
  | "Milk"
  | "Spices";

export type Appliance = "Microwave" | "Electric Kettle" | "Stove";

export interface Recipe {
  id: string;
  name: string;
  emoji: string;
  description: string;
  ingredients: Ingredient[];
  appliance: Appliance;
  prepMinutes: number;
  calories: number;
  steps: string[];
}

export const INGREDIENTS: Ingredient[] = [
  "Bread",
  "Eggs",
  "Maggi",
  "Cheese",
  "Potatoes",
  "Milk",
  "Spices",
];

export const APPLIANCES: Appliance[] = ["Microwave", "Electric Kettle", "Stove"];

export const RECIPES: Recipe[] = [
  {
    id: "cheesy-maggi",
    name: "Cheesy Masala Maggi",
    emoji: "🍜",
    description: "The dorm classic, upgraded with a molten cheese pull.",
    ingredients: ["Maggi", "Cheese", "Spices"],
    appliance: "Electric Kettle",
    prepMinutes: 5,
    calories: 380,
    steps: [
      "Break Maggi into a bowl, add tastemaker and a pinch of extra spices.",
      "Pour boiling water from the kettle until noodles are just covered.",
      "Cover and wait 3 minutes, then stir well.",
      "Tear cheese over the top, cover 30 seconds until melted.",
      "Mix gently and eat straight from the bowl.",
    ],
  },
  {
    id: "egg-maggi",
    name: "Egg Drop Maggi",
    emoji: "🥚",
    description: "Silky egg ribbons swirled through hot noodles.",
    ingredients: ["Maggi", "Eggs", "Spices"],
    appliance: "Stove",
    prepMinutes: 5,
    calories: 340,
    steps: [
      "Boil 1.5 cups water in a pan, add Maggi and tastemaker.",
      "Cook 2 minutes until noodles soften.",
      "Beat an egg and drizzle it in slowly while stirring.",
      "Simmer 1 more minute until egg sets in ribbons.",
      "Finish with a dash of spices and serve hot.",
    ],
  },
  {
    id: "mug-omelette",
    name: "Microwave Mug Omelette",
    emoji: "🍳",
    description: "Fluffy omelette in a mug — zero pan, zero mess.",
    ingredients: ["Eggs", "Milk", "Cheese", "Spices"],
    appliance: "Microwave",
    prepMinutes: 4,
    calories: 260,
    steps: [
      "Grease a large mug and crack in 2 eggs.",
      "Add a splash of milk, spices, and whisk with a fork.",
      "Stir in grated cheese.",
      "Microwave 90 seconds, stir, then 60 more seconds until set.",
      "Let stand 30 seconds and eat from the mug.",
    ],
  },
  {
    id: "cheese-toast",
    name: "Crispy Cheese Toast",
    emoji: "🧀",
    description: "Golden, gooey, and ready before your playlist ends.",
    ingredients: ["Bread", "Cheese", "Spices"],
    appliance: "Stove",
    prepMinutes: 4,
    calories: 290,
    steps: [
      "Layer cheese between two bread slices.",
      "Toast on a dry pan over medium heat, 2 minutes per side.",
      "Press gently until golden and the cheese melts.",
      "Sprinkle spices on top, slice diagonally, serve.",
    ],
  },
  {
    id: "bread-egg-toast",
    name: "Egg-in-a-Hole Toast",
    emoji: "🍞",
    description: "A fried egg tucked inside crispy golden bread.",
    ingredients: ["Bread", "Eggs", "Spices"],
    appliance: "Stove",
    prepMinutes: 5,
    calories: 240,
    steps: [
      "Cut a hole in the center of a bread slice.",
      "Place on a hot greased pan and crack an egg into the hole.",
      "Season with spices, cook 2 minutes.",
      "Flip carefully, cook 1–2 minutes until the yolk sets.",
      "Serve with the toasted cut-out circle on top.",
    ],
  },
  {
    id: "microwave-potato",
    name: "5-Minute Jacket Potato",
    emoji: "🥔",
    description: "Fluffy potato with a melty cheese core, no oven needed.",
    ingredients: ["Potatoes", "Cheese", "Spices"],
    appliance: "Microwave",
    prepMinutes: 5,
    calories: 310,
    steps: [
      "Poke a potato all over with a fork.",
      "Microwave on high 4–5 minutes, turning once, until soft.",
      "Split open and fluff the inside with a fork.",
      "Stuff with cheese and spices.",
      "Microwave 30 more seconds until the cheese melts.",
    ],
  },
  {
    id: "masala-fries",
    name: "Kettle Masala Potato Cup",
    emoji: "🍟",
    description: "Soft spiced potato cubes made with just boiling water.",
    ingredients: ["Potatoes", "Spices"],
    appliance: "Electric Kettle",
    prepMinutes: 5,
    calories: 180,
    steps: [
      "Dice a potato into small cubes (small = fast).",
      "Place in a heatproof bowl, cover with boiling kettle water.",
      "Cover and steep 4 minutes until fork-tender.",
      "Drain well, toss generously with spices and a pinch of salt.",
    ],
  },
  {
    id: "sweet-milk-bread",
    name: "Warm Milk Bread Bowl",
    emoji: "🥛",
    description: "Comfort-food bread pudding, dorm style.",
    ingredients: ["Bread", "Milk", "Spices"],
    appliance: "Microwave",
    prepMinutes: 4,
    calories: 220,
    steps: [
      "Tear bread into chunks into a microwave-safe bowl.",
      "Pour warm milk over until just soaked.",
      "Add a pinch of cardamom or cinnamon from your spice kit.",
      "Microwave 60–90 seconds until warm and custardy.",
    ],
  },
  {
    id: "boiled-eggs",
    name: "Kettle Boiled Eggs",
    emoji: "🥚",
    description: "Perfect boiled eggs using only your electric kettle.",
    ingredients: ["Eggs", "Spices"],
    appliance: "Electric Kettle",
    prepMinutes: 5,
    calories: 140,
    steps: [
      "Place eggs gently in the kettle, cover with cold water.",
      "Boil, then let sit in the hot water 4 minutes.",
      "Transfer to cold water for 1 minute.",
      "Peel, halve, and dust with spices and salt.",
    ],
  },
  {
    id: "cheese-bread-mw",
    name: "Microwave Cheese Melt",
    emoji: "🧇",
    description: "Emergency gooey cheese bread in 60 seconds.",
    ingredients: ["Bread", "Cheese"],
    appliance: "Microwave",
    prepMinutes: 2,
    calories: 250,
    steps: [
      "Lay cheese slices on bread.",
      "Microwave 45–60 seconds until the cheese bubbles.",
      "Fold, wait 10 seconds (it's hot!), and devour.",
    ],
  },
  {
    id: "plain-maggi",
    name: "Classic Kettle Maggi",
    emoji: "🍥",
    description: "Two minutes to happiness. The original.",
    ingredients: ["Maggi"],
    appliance: "Electric Kettle",
    prepMinutes: 3,
    calories: 300,
    steps: [
      "Break Maggi into a bowl with the tastemaker.",
      "Cover with boiling water, lid on.",
      "Wait 3 minutes, stir, done.",
    ],
  },
  {
    id: "masala-milk",
    name: "Spiced Warm Milk",
    emoji: "☕",
    description: "A cozy nightcap for late study sessions.",
    ingredients: ["Milk", "Spices"],
    appliance: "Microwave",
    prepMinutes: 3,
    calories: 150,
    steps: [
      "Pour milk into a large mug (leave room at the top).",
      "Add a pinch of turmeric, cinnamon, or cardamom.",
      "Microwave 90 seconds until steaming, stir, sip slowly.",
    ],
  },
];
