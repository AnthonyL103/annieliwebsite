export const eatCleanBackground = [
  {
    title: "Dieting doesn’t have to suck!",
    icon: "",

    text: "Like many people, I started my fitness journey because I wanted to improve my physical appearance. I soon realized that going to the gym was only part of it. A lot of my progress happened in the kitchen. As a certified food fanatic, the thought of dieting made me tremble. I was determined to find alternatives to the bland beef-and-rice meals I’d always associated with diet culture, so I started experimenting with new foods. During my weight-loss journey, that meant learning to make whole-food meals I genuinely looked forward to, like maple banana oats with egg whites or crispy chicken tacos with pico and jalapeño crema. It turns out staying consistent was a lot easier when I was excited about what I got to eat.",
  },
  {
    title: "The beginning of my fitness content creation…",
    icon: '🎥',
    text: "When friends began noticing my progress, they started asking about my recipes and meal plan. That inspired me to start a fitness TikTok account to share what I was making. I was so happy to hear from friends and from girls online with goals similar to mine who loved the videos and took inspiration from them. Some told me how hard it was to find creators who focused on petite fitness. (I’m 5′2″ AND A HALF!!!) I wanted to find a way to help people whose bodies, routines, and goals were different from mine, too.",
  },
  {
    title: "Cooking up food… and an idea?",
    icon: '💡',
    text: "There’s a lot that goes into a personal meal plan. What I eat as a very active 5′2″ woman trying to lose body fat might look pretty different from what a 6′0″ guy trying to gain muscle wants on his plate. Even with a recipe in hand, people still have to figure out what fits their goals, what they enjoy eating, what they can afford, and how to turn seven days of meals into one grocery trip. That became the idea for EatClean.",
  },
  {
    title: "What is EatClean?",
    icon: '🛒',
    text: "On a random Saturday, I turned EatClean from an idea into a working prototype using HTML, CSS, and JavaScript, with AI-assisted development. I also used Figma Make to design a mobile prototype. I incorporated recipes from my own weight-loss journey and built the app around three questions I ask myself every week. What do I want to eat? Does it fit my goals? What do I actually need to buy?",
  },
] as const

export const eatCleanSteps = [
  {
    title: 'Understand the starting point and choose a goal',
    body: [
      'A short survey asks adults for their age, height, weight, biological sex, and activity level. The prototype uses the Mifflin–St Jeor equation and an activity factor to estimate daily energy expenditure.',
      'The goal screen displays the estimated maintenance calories before asking users to pick Cut, Maintain, or Bulk. The prototype sets the daily planning target at 95%, 100%, or 105% of that estimate, respectively.',
    ],
    images: [[2, 'Starting-point survey'], [3, 'Maintenance estimate and goal selection']],
    pose: 'shrug',
    note: ["When I first got into fitness, the four letters TDEE kept showing up.", "The first thing all the fitness creators I followed recommended was using a TDEE calculator to estimate my maintenance calories. Basically, how much could I eat on an average day and stay around the same weight? I wanted EatClean to give people that starting point before asking them to choose a goal."],
  },
  {
    title: 'Turn calories into daily nutrition targets',
    body: [
      'The carb screen offers Low, Moderate, and High presets that allocate 40%, 50%, or 60% of the selected calorie target to carbohydrates. The preset changes the split between carbohydrates, protein, and fat while keeping the calorie target fixed.',
      'The next screen shows all three targets in grams and keeps fiber visible separately at 14 grams per 1,000 calories.',
    ],
    images: [[4, 'Choose a carbohydrate level'], [5, 'Review daily nutrition targets']],
    pose: 'teacher',
    note: ["Macro breakdowns are just as important as calorie intake!", "I wanted people to see what the same calorie goal could look like on their plate. Carbs help fuel harder workouts, so I added a high-carb option for days when I’d want oats before training and a rice bowl after. The moderate option gives me room for a mix, and the low-carb option leaves a bigger share of my calories for protein and fat. I pay attention to protein for muscle repair, and I wanted fiber to have its own number because it’s easy to overlook when I’m only looking at calories and macros. Foods like oats, beans, and berries help me get it in."],
  },
  {
    title: 'Choose what to leave out and set a budget',
    body: [
      'Users can select common allergens or type an ingredient to exclude. The app flags names it cannot match to its ingredient catalog. Recognized exclusions carry through to the original plan and swaps.',
      'Dislikes are optional. The final survey screen asks for a weekly budget for one person and offers a general list or a store-specific list for Trader Joe’s, Sprouts, or Whole Foods Market.',
    ],
    images: [[6, 'Recognized exclusions'], [7, 'Unrecognized ingredient warning'], [8, 'Optional dislikes'], [9, 'Store and weekly budget']],
    pose: 'facepalm',
    note: ["I used to ask users to pick 3-5 favorite foods, before realizing that was inefficient.", "If I picked chicken, salmon, and eggs, how would the app know I also liked tofu? Asking what I’d leave out was a much easier and user-convenient question. It also kept more recipes on the table for people who eat a little bit of everything."],
  },
  {
    title: 'Build the week, keep favorites, and swap meals',
    body: [
      'EatClean builds a seven-day plan with breakfast, lunch, and dinner. It checks nutrition totals across each full day, applies ingredient exclusions, and estimates the cost of buying complete grocery packages. If no sample week fits, it asks users to change their budget or food choices.',
      'Users can open recipes, keep a meal and its portions, or preview replacement meals and their effect on the weekly grocery bill. After a swap, the app can adjust unlocked portions. A budget change may require rebuilding the week, but the existing plan is preserved if a replacement cannot be generated.',
    ],
    images: [[10, 'Weekly review'], [11, 'When no week fits'], [12, 'Keep a meal and its portions'], [13, 'Preview a dinner swap'], [14, 'Review the swapped day'], [15, 'Change the weekly budget'], [16, 'Preserve the existing week']],
    pose: 'chef',
    note: ["A lot of these meals were crafted in my very own kitchen!", "I put in recipes I actually make again, like banana cream protein oats and crispy chicken tacos with jalapeño crema. I also caught a day in testing that gave me 144 grams of protein when my target was 117. Each meal looked fine on its own. Seeing the whole day add up was what made me change how the planner checks the numbers."],
  },
  {
    title: 'Confirm meals and shop in familiar units',
    body: [
      'The grocery list combines ingredients across recipes. What to Buy shows a checklist in units people use at the store, like cartons, tubs, and bags. The prototype includes six product links across three stores and uses typical package sizes when it has no retailer match.',
      'Cost Breakdown shows package counts, estimated prices and subtotals, and how the weekly estimate compares with the budget.',
    ],
    images: [[17, 'What to Buy checklist'], [18, 'Cost Breakdown view']],
    pose: 'confused',
    note: ["I don’t think in grams when I’m standing in the produce aisle.", "My first grocery list told me how many grams of avocado I needed. That’s helpful when I’m cooking, but at the store I just want to know how many avocados to grab. That’s why I made the list show packages and added a separate cost breakdown. I’d love to add product photos and eventually show what’s available at the store I’m actually going to."],
  },
  {
    title: 'Use the plan throughout the week',
    body: [
      'After confirming the grocery list, users get a dated calendar with breakfast, lunch, and dinner for every day. They can open a day’s portions, return to the checklist, or restart the simulation after a confirmation. The plan and checked items are saved in the same browser.',
      'Each calendar day lists its planned meals and opens a view with ingredients, portion sizes, and cooking instructions.',
    ],
    images: [[19, 'Weekly calendar'], [20, 'A day’s meals and portions'], [21, 'Restart confirmation']],
    pose: 'mischievous',
    note: ["You've reached the end, but we're just getting started...", "I’m picturing a little Pinterest-style board for meals I want to try. I could save something on a Tuesday and see it in the following week’s plan with the ingredients already on my grocery list. I’d also like to explore set-duration custom orders, and automated grocery ordering straight from a confirmed list right to a customer's door."],
  },
] as const
