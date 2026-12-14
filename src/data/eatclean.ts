export const eatCleanBackground = [
  {
    title: 'Dieting doesn’t have to suck!',
    text: 'Like most people, I originally got into fitness to improve my physical appearance—and quickly realized that workouts were only half the equation. Most of my real momentum happened in the kitchen. As a certified food fanatic, traditional dieting sounded miserable. Instead of forcing down bland beef-and-rice meals, I started experimenting with flavorful, whole-food alternatives I actually craved, like maple banana oats with egg whites or crispy chicken tacos with pico and jalapeño crema. Consistency became much easier once I was genuinely excited about my meals.',
  },
  {
    title: 'The beginning of my fitness content creation…',
    text: 'Once friends started asking about my meals and routine, I launched a fitness TikTok account to document and share my recipes. Connecting with friends and followers who shared similar goals was deeply rewarding—especially hearing from women who struggled to find relatable guidance for petite frames (**I’m 5′2″ AND A HALF!!**). At the same time, I wanted to build a tool that could adapt to bodies, schedules, and goals very different from my own.',
  },
  {
    title: 'Cooking up food… and an idea?',
    text: 'Personalizing a weekly meal plan involves balancing a lot of moving parts. What works for an active 5′2″ woman cutting body fat looks very different from what a 6′0″ lifter needs to gain muscle. Even with great recipes on hand, users still face the practical work of aligning nutrition targets, food preferences, grocery budgets, and weekly shopping lists. Solving that end-to-end workflow is what sparked **EatClean**.',
  },
] as const

export const eatCleanWorkflowOverview = [
  "Personal nutrition planning fails at the intersection of three competing constraints: macro accuracy, personal taste preferences, and retail grocery budgets. While sharing recipes online, I noticed that users with different body metrics, activity levels, and goals struggled to translate standalone recipes into a realistic, affordable seven-day plan without manual spreadsheet math.",
  "To solve this, I designed and engineered EatClean—an end-to-end, browser-based constraint solver and meal planner built around a three-part user workflow:",
  [
    "Calibrate: Establish physiological baselines and macronutrient targets.",
    "Constrain & Optimize: Filter dietary exclusions and solve for a 21-meal weekly schedule within a strict retail budget.",
    "Execute: Convert culinary recipe weights into real-world grocery packages and persistent daily schedules."
  ]
] as const

export const eatCleanSteps = [
  {
    title: "Establish a Baseline Before Setting a Goal",
    body: [
      "EatClean opens with a two-step progressive onboarding flow designed to anchor user decisions in transparent physiological data rather than arbitrary calorie targets.",
      "On Photo 1, the application collects adult baseline inputs (age, biological sex, height, weight, and a five-tier activity multiplier). Under the hood, the engine computes Resting Energy Expenditure (REE) via the Mifflin–St Jeor equation and applies the selected activity factor to derive Total Daily Energy Expenditure (TDEE).",
      "Rather than asking users to select a weight goal immediately, I isolated the Estimated Maintenance output onto Photo 2. Separating calculation from goal selection reduces cognitive load and builds user trust by showing *why* a target exists before applying directional adjustments:",
      [
        "Cut: Sets daily caloric ceiling 5% below estimated maintenance.",
        "Maintain: Preserves baseline TDEE.",
        "Bulk: Sets daily caloric ceiling 5% above estimated maintenance."
      ]
    ],
    images: [
      [
        "01-Starting-point.png",
        "Starting point"
      ],
      [
        "02-Maintenance-and-goal.png",
        "Maintenance and goal"
      ]
    ],
    pose: "shrug",
    note: [
      "Most nutrition apps jump straight to asking users to pick a target weight or calorie deficit.",
      "Early testing showed that jumping straight into goal-setting creates friction when users don't know their baseline. Separating TDEE calculation from goal selection gives users a concrete anchor point before committing to a directional target."
    ]
  },
  {
    title: "Translate Calories into Dynamic Nutrition Targets",
    body: [
      "A calorie ceiling alone does not give a planning algorithm enough structure to balance meals. On Photo 1, users select from three carbohydrate distribution presets—Lower Carb (40%), Moderate Carb (50%), or Higher Carb (60%)—tailored to different training intensities and food preferences.",
      "On Photo 2, the state manager dynamically converts that percentage split into daily gram targets for protein, carbohydrates, and fats, while holding the primary caloric constraint constant. Additionally, I engineered dietary fiber as a first-class constraint rather than an afterthought, calculating a dedicated daily floor using the clinical benchmark of 14g per 1,000 kcal to ensure downstream meal combinations prioritize satiety and nutrient density."
    ],
    images: [
      [
        "03-Carbohydrate-preference.png",
        "Carbohydrate preference"
      ],
      [
        "04-Daily-nutrition-targets.png",
        "Daily nutrition targets"
      ]
    ],
    pose: "teacher",
    note: [
      "A single calorie number doesn’t tell users how to structure their actual plate.",
      "By building three dynamic macro presets that hold total calories constant—and elevating fiber as a visible target alongside protein, carbs, and fat—users can immediately see how different nutrition splits translate into real foods like oats, rice bowls, and berries."
    ]
  },
  {
    title: "Filter Constraints and Set a Weekly Budget",
    body: [
      "Before generating a meal schedule, the final three onboarding screens capture hard dietary boundaries, ingredient preferences, and financial constraints:",
      [
        "Allergy & Ingredient Validation (Photos 1–2): Users toggle common allergens or enter custom exclusions. I implemented client-side validation against the app's ingredient catalog so unrecognized entries (e.g., \"eggplant\") are caught and flagged immediately before the user advances, preventing silent failures in the meal solver.",
        "Exclusion-Based Preference Filtering (Photo 3): Originally, this step required users to positively select 3–5 favorite foods per category. Prototype testing revealed high onboarding friction and false-negative filtering—users who ate most foods had the most taps, and selecting chicken, salmon, and eggs caused the engine to exclude tofu. Pivoting to an optional exclusion filter (\"Any foods you dislike?\") reduced interaction cost and preserved a wider recipe pool for the planner.",
        "Retailer & Budget Scoping (Photo 4): Users choose a target grocer (Trader Joe’s, Sprouts, Whole Foods Market, or General) and define a single-person weekly budget, allowing the engine to optimize for actual full-package retail prices rather than theoretical per-gram ingredient costs."
      ]
    ],
    images: [
      [
        "05a-Unrecognized-ingredient.png",
        "Unrecognized ingredient"
      ],
      [
        "05b-Allergy-exclusions.png",
        "Allergy exclusions"
      ],
      [
        "06-Optional-dislikes.png",
        "Optional dislikes"
      ],
      [
        "07-Store-and-budget.png",
        "Store and budget"
      ]
    ],
    pose: "facepalm",
    note: [
      "My first onboarding prototype asked users to pick 3–5 favorite foods per category—and it completely backfired.",
      "Requiring positive selection created unnecessary onboarding friction and overly constrained the recommendation engine. Flipping the interaction to an optional exclusion filter drastically reduced taps and kept the maximum number of recipes in play."
    ]
  },
  {
    title: "Generate, Customize, and Validate a 21-Meal Week",
    body: [
      "EatClean’s constraint solver generates a 7-day, 21-meal schedule (breakfast, lunch, and dinner) from a curated recipe database, scaling ingredient portions to hit daily macro targets while tracking cumulative retail package costs.",
      [
        "Edge-Case & Fallback Handling (Photo 1): If user constraints (e.g., a $1 budget combined with strict exclusions) yield no valid 7-day solution, the system surfaces a clear recovery state prompting the user to adjust their budget or preferences without crashing.",
        "Daily Aggregate Validation (Photos 2–3): During internal QA testing, an early build generated a day totaling 144g of protein against a 117g target because recipes were validated individually rather than cumulatively. I refactored the solver to validate full-day aggregate totals before rendering a schedule. Users can inspect any day's macro adherence, expand recipes for exact gram weights and cooking steps, and Keep (lock) preferred meals.",
        "Stateful Meal Swapping & Live Cost Previews (Photos 4–5): Selecting Swap filters eligible replacements against all active exclusions and displays the updated weekly grocery total before the user commits (e.g., showing whether a dinner swap reuses existing pantry items or triggers a new package purchase, dropping the weekly total from $99.90 to $97.45). Once selected, the engine automatically re-scales remaining unlocked portions for that day to keep daily macros aligned.",
        "Non-Destructive Budget Re-Optimization (Photos 6–7): Users can modify their weekly budget directly from the review dashboard. If a lower budget requires rebuilding the week, a modal warns that kept meals will reset; if no feasible plan exists at the new price point, the system preserves the user's current week intact."
      ]
    ],
    images: [
      [
        "08a-No-week-within-budget.png",
        "No week within budget"
      ],
      [
        "08b-Weekly-review.png",
        "Weekly review"
      ],
      [
        "09-Recipe-and-kept-breakfast.png",
        "Recipe and kept breakfast"
      ],
      [
        "10a-Swap-preview.png",
        "Swap preview"
      ],
      [
        "10b-After-dinner-swap.png",
        "After dinner swap"
      ],
      [
        "11a-Change-budget.png",
        "Change budget"
      ],
      [
        "11b-Budget-preserves-week.png",
        "Budget preserves week"
      ]
    ],
    pose: "chef",
    note: [
      "Usability testing on my own prototype caught a major flaw in how the planner validated meals.",
      "Individual meals looked balanced, yet the daily aggregate overshot my 117g protein target at 144g. Refactoring the engine to validate full-day cumulative totals—and pairing Keep/Swap controls with live weekly cost previews—gave users true control without breaking their targets."
    ]
  },
  {
    title: "Convert Recipe Weights into Retail Shopping Units",
    body: [
      "Confirming the weekly plan transitions the user into the grocery aggregation module, which consolidates shared ingredients across all 21 meals and bridges the gap between culinary measurement units (grams) and retail purchasing units (packages).",
      "The interface provides two synchronized views:",
      [
        "What to Buy (Photo 1): An interactive shopping checklist translated into familiar retail units (e.g., cartons of eggs, tubs of Greek yogurt, bags of avocados), featuring six verified deep links to retailer product pages (such as Trader Joe’s Teeny Tiny Avocados).",
        "Cost Breakdown (Photo 2): A transparent financial ledger displaying package quantities, unit prices, line-item subtotals, and final spend against the user's weekly budget ($97.45 of $100.00)."
      ]
    ],
    images: [
      [
        "12-What-to-buy.png",
        "What to buy"
      ],
      [
        "13-Cost-breakdown.png",
        "Cost breakdown"
      ]
    ],
    pose: "confused",
    note: [
      "Users cook in grams, but they shop in packages.",
      "My v1 grocery list output raw ingredient weights, which created cognitive load standing in the produce aisle. Building a unit-conversion layer that aggregates cross-recipe weights into real retail packages—paired with a transparent cost ledger—made the list immediately actionable."
    ]
  },
  {
    title: "Execute the Plan with Persistent Local State",
    body: [
      "Once the grocery list is confirmed, EatClean shifts from a planning workflow to an execution companion:",
      [
        "Dated Weekly Schedule (Photo 1): Renders a Monday–Sunday calendar view highlighting the active day, with one-click navigation back to the grocery checklist.",
        "Daily Execution View (Photo 2): Allows users to drill into any confirmed day's recipes, exact gram portions, and macro summaries while cooking.",
        "Client-Side Persistence & Safeguarded Reset (Photo 3): Engineered with zero backend dependencies, the prototype persists confirmed plans and checked grocery items in browser localStorage across sessions, supported by a confirmation modal before clearing local state."
      ]
    ],
    images: [
      [
        "14-Weekly-calendar.png",
        "Weekly calendar"
      ],
      [
        "15-Day-and-portions.png",
        "Day and portions"
      ],
      [
        "16-Restart-simulation.png",
        "Restart simulation"
      ]
    ],
    pose: "mischievous",
    note: [
      "This calendar turns a generic recipe list into your actual weekly routine.",
      "Having the dated schedule, quick portion views, and checked grocery items persistently saved in the browser turns EatClean into an essential execution companion. To see where we go from here, check out the \"Roadmap\" tab for a detailed product roadmap."
    ]
  }
] as const
