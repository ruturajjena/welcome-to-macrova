/**
 * MACROVA — SINGLE SOURCE OF TRUTH
 *
 * Every string, colour, link and media path the homepage renders lives here.
 * Colours are the app's own palettes (lib/ui/theme.dart in macrova-flutter), so
 * the site always looks like the product. Claims must match what the app does:
 * check the app before adding one.
 */

/* --------------------------------------------------------------- palettes -- */

/** a = deep end, b = bright end of each gradient. */
const palettes = {
  ember: {
    accent: "#FF8A3D",
    "kcal-a": "#FF4D1F",
    "kcal-b": "#FF9F43",
    "protein-a": "#1D4ED8",
    "protein-b": "#4F86FF",
    "carbs-a": "#D07A00",
    "carbs-b": "#F7BC2C",
    "fat-a": "#9B0F25",
    "fat-b": "#E02841",
  },
  aurora: {
    accent: "#46F0C8",
    "kcal-a": "#00C2A0",
    "kcal-b": "#6CFFDA",
    "protein-a": "#4B2BD9",
    "protein-b": "#8C6BFF",
    "carbs-a": "#0057D9",
    "carbs-b": "#3D9BFF",
    "fat-a": "#A3123A",
    "fat-b": "#E8335A",
  },
  electric: {
    accent: "#B57BFF",
    "kcal-a": "#7B2CFF",
    "kcal-b": "#C77DFF",
    "protein-a": "#0072D6",
    "protein-b": "#1FC8FF",
    "carbs-a": "#3A9A00",
    "carbs-b": "#8EE000",
    "fat-a": "#B0002A",
    "fat-b": "#FF2D55",
  },
} as const;

export type PaletteKey = keyof typeof palettes;

const screen = (n: string) => `/assets/v3/screens/${n}.webp`;
const plate = (n: string) => `/assets/v3/plates/${n}.webp`;

export const theme = {
  brand: {
    name: "Macrova",
    domain: "https://macrova.in",
    tagline: "AI calorie and macro tracker",
    stores: {
      apple: "https://apps.apple.com/us/app/macrova-ai-nutrition/id6778376235",
      google: "https://play.google.com/store/apps/details?id=com.ruturajjena.junkfoodtracker",
    },
    social: [
      { label: "Instagram", href: "https://www.instagram.com/macrova_ai" },
      { label: "X", href: "https://x.com/macrova_app" },
    ],
  },

  palettes,

  nav: {
    links: [
      { label: "Your day", href: "#day" },
      { label: "Scan", href: "#scan" },
      { label: "Train", href: "#train" },
      { label: "Plans", href: "#plans" },
      { label: "Free & Premium", href: "#tiers" },
    ],
    app: { label: "Web dashboard", href: "https://app.macrova.in" },
    cta: { label: "Get the app", href: "#download" },
  },

  hero: {
    lines: ["Know your food.", "Own your day."],
    sub: "Take a photo of your plate. Macrova estimates the calories, protein, carbs and fat, and shows what’s left for today.",
    note: "Free to download on iPhone and Android",
    screen: screen("home"),
    screenAlt: "Macrova home screen: 1,515 calories left, with protein, carbs and fat against their targets and a dinner suggestion",
    plate: plate("paneer"),
    plateAlt: "Paneer curry in a dark bowl",
  },

  /** Example day. Each meal's macros add up to its calories. */
  day: {
    title: "One day, measured.",
    sub: "Scroll through an example day.",
    target: { kcal: 2000, protein: 110, carbs: 230, fat: 75 },
    leftLabel: "kcal left",
    done: "Dinner done, with 170 kcal to spare.",
    meals: [
      { time: "8:20", slot: "Breakfast", name: "Oats with banana", plate: plate("oats"), kcal: 410, protein: 18, carbs: 62, fat: 10 },
      { time: "12:45", slot: "Lunch", name: "Tofu rice bowl", plate: plate("rice_bowl"), kcal: 620, protein: 38, carbs: 76, fat: 18 },
      { time: "16:30", slot: "Snack", name: "Fruit bowl", plate: plate("fruit"), kcal: 200, protein: 2, carbs: 46, fat: 1 },
      { time: "20:15", slot: "Dinner", name: "Salmon and greens", plate: plate("fish"), kcal: 600, protein: 44, carbs: 14, fat: 41 },
    ],
  },

  scan: {
    title: "One photo. Every macro.",
    sub: "Point your camera at a plate, or type what you ate. The estimate arrives in seconds, ready to check and log.",
    photo: "/assets/v3/photos/dosa.webp",
    photoAlt: "Masala dosa with coconut chutney and sambar",
    screen: screen("scan"),
    screenAlt: "Macrova result for a masala dosa with chutney: 415 calories, 9 g protein, 62 g carbs and 14 g fat",
    result: [
      { label: "kcal", value: 415, unit: "", tone: "kcal" },
      { label: "Protein", value: 9, unit: "g", tone: "protein" },
      { label: "Carbs", value: 62, unit: "g", tone: "carbs" },
      { label: "Fat", value: 14, unit: "g", tone: "fat" },
    ],
  },

  train: {
    title: "See every rep before you lift.",
    sub: "Your AI workout plan comes with 63 3D exercise demos. The muscles you’re training light up red.",
    premium: "Included with Premium",
    pick: "Pick an exercise",
    target: "Target muscles",
    also: "Also working",
    /** Muscles come from lib/core/exercise_library.dart. */
    moves: [
      { id: "goblet-squat", name: "Goblet squat", target: ["Quads", "Glutes"], also: ["Inner thighs"] },
      { id: "deadlift", name: "Deadlift", target: ["Glutes", "Hamstrings", "Lower back"], also: ["Quads", "Upper back"] },
      { id: "barbell-bench-press", name: "Bench press", target: ["Chest", "Triceps"], also: ["Shoulders"] },
      { id: "pull-up", name: "Pull-up", target: ["Back", "Biceps"], also: ["Upper back"] },
      { id: "barbell-overhead-press", name: "Overhead press", target: ["Shoulders", "Triceps"], also: ["Upper back"] },
      { id: "barbell-row", name: "Barbell row", target: ["Back", "Upper back"], also: ["Biceps", "Lower back"] },
      { id: "push-up", name: "Push-up", target: ["Chest", "Triceps"], also: ["Shoulders"] },
      { id: "hip-thrust", name: "Hip thrust", target: ["Glutes"], also: ["Hamstrings"] },
    ],
  },

  insights: {
    title: "Find out what’s really working.",
    sub: "Every week gets a review, a grade and one clear thing to focus on next.",
    screen: screen("insights_light"),
    screenAlt: "Macrova insights in light mode: a weekly review graded B and a body weight trend",
    points: [
      { value: "7 of 7", label: "days logged" },
      { value: "6 of 7", label: "days protein target met" },
      { value: "−0.42 kg", label: "a week, on average" },
    ],
    pointsNote: "Example week, as shown in the app",
    list: "Look back over 7, 15 or 30 days. Track water, body weight and streaks in the same place.",
  },

  plans: {
    title: "A week of meals, planned for you.",
    sub: "Tell Macrova your goal, diet, cuisine and schedule. It writes seven days of meals with the macros worked out, Indian food included.",
    premium: "Included with Premium",
    screen: screen("plan"),
    screenAlt: "Macrova meal plan for one day, with breakfast, lunch, a snack and dinner",
    week: [
      { day: "Mon", name: "Yogurt, granola and berries", plate: plate("yogurt") },
      { day: "Tue", name: "Paneer curry", plate: plate("paneer") },
      { day: "Wed", name: "Garden salad", plate: plate("salad") },
      { day: "Thu", name: "Poha", plate: plate("poha") },
      { day: "Fri", name: "Tandoori chicken", plate: plate("chicken") },
      { day: "Sat", name: "Dal tadka", plate: plate("dal") },
      { day: "Sun", name: "Biryani", plate: plate("biryani") },
    ],
  },

  looks: {
    title: "Make it yours.",
    sub: "Macrova comes in three colour themes, each in light and dark. Pick one and this page changes with it.",
    options: [
      { key: "ember", name: "Ember", screen: screen("home") },
      { key: "aurora", name: "Aurora", screen: screen("home_aurora") },
      { key: "electric", name: "Electric", screen: screen("home_electric") },
    ] as { key: PaletteKey; name: string; screen: string }[],
    screenAlt: "Macrova home screen in the selected colour theme",
  },

  languages: {
    title: "Speaks your language.",
    sub: "Switch any time in the app.",
    screenAlt: "Macrova home screen in the selected language",
    list: [
      { code: "en", name: "English", native: "English", screen: screen("home") },
      { code: "hi", name: "Hindi", native: "हिन्दी", screen: screen("home_hi") },
      { code: "or", name: "Odia", native: "ଓଡ଼ିଆ", screen: screen("home_or") },
      { code: "es", name: "Spanish", native: "Español", screen: screen("home_es") },
      { code: "fr", name: "French", native: "Français", screen: screen("home_fr") },
      { code: "de", name: "German", native: "Deutsch", screen: screen("home_de") },
      { code: "ja", name: "Japanese", native: "日本語", screen: screen("home_ja") },
    ],
  },

  /** No prices here: they are shown in the app before purchase. */
  tiers: {
    title: "Track for free. Plan with Premium.",
    note: "Prices are shown in the app before you subscribe. Cancel anytime in your App Store or Google Play account.",
    free: {
      name: "Free",
      items: [
        "Photo and text food logging, with a daily AI limit",
        "Personal calorie and macro targets",
        "Weekly review and 7, 15 and 30-day trends",
        "Water, body weight and streaks",
        "All seven languages and three themes",
      ],
    },
    premium: {
      name: "Premium",
      lead: "Everything in Free, plus",
      items: [
        "AI meal plans for the whole week",
        "AI workout plans with 3D exercise demos",
        "AI insights and the full set of health tags",
        "Higher daily AI limits",
      ],
    },
    web: {
      text: "Prefer a bigger screen? See your numbers in the web dashboard with the same account.",
      label: "Open the web dashboard",
      href: "https://app.macrova.in",
    },
  },

  faq: {
    title: "Questions, answered.",
    items: [
      {
        q: "What is Macrova?",
        a: "Macrova is an AI calorie and macro tracker for iPhone and Android. It estimates the calories, protein, carbs and fat in a meal from a photo or a short description, and shows how the meal fits your daily targets. Premium adds AI meal plans and AI workout plans.",
      },
      {
        q: "Is Macrova free?",
        a: "Yes, you can download it and track your food for free, with a daily limit on AI scans. AI meal plans, AI workout plans and AI insights are part of Macrova Premium, a monthly or yearly subscription. The price is shown in the app before you subscribe.",
      },
      {
        q: "How accurate are the photo estimates?",
        a: "They’re estimates, not lab measurements. A clear, well-lit photo of the whole plate works best. You can check the result before logging it. Macrova offers general wellness information and isn’t a substitute for medical advice.",
      },
      {
        q: "Does it know Indian food?",
        a: "Yes. You can log dishes such as dosa, poha, dal and biryani by photo or by name, and choose Indian cuisines for your meal plan.",
      },
      {
        q: "Which languages does it support?",
        a: "English, Hindi, Odia, Spanish, French, German and Japanese.",
      },
      {
        q: "What happens to my data?",
        a: "Macrova never sells your personal information. AI features send the details they need to Anthropic (Claude) or Google (Gemini), only after you agree, and you can turn this off at any time in the app. You can also delete your account from the app. The privacy policy has the full details.",
      },
    ],
  },

  download: {
    title: "What’s on your plate?",
    sub: "Download Macrova and find out in one photo.",
    qr: "Scan with your phone",
    plates: [plate("salad"), plate("rice_bowl")],
  },

  footer: {
    links: [
      { label: "Support", href: "/support/" },
      { label: "Privacy", href: "/privacy/" },
      { label: "Web dashboard", href: "https://app.macrova.in" },
    ],
    email: "macrovatracker@gmail.com",
    disclaimer:
      "Nutrition values are AI estimates. Macrova provides general wellness information and is not a substitute for professional medical advice.",
    /** Required by the model's licence (CC BY 4.0). Keep it on the page. */
    credit: {
      text: "Exercise figure adapted from BodyParts3D, © The Database Center for Life Science, CC BY 4.0",
      href: "https://dbarchive.biosciencedbc.jp/en/bodyparts3d/lic.html",
    },
    copyright: `© ${new Date().getFullYear()} Macrova`,
  },

  seo: {
    title: "Macrova: AI Calorie Counter & Macro Tracker for iPhone and Android",
    description:
      "Take a photo of your plate and Macrova estimates the calories, protein, carbs and fat. Free AI calorie counter and macro tracker, with Premium meal and workout plans, in 7 languages.",
    keywords: [
      "AI calorie counter",
      "macro tracker",
      "photo food logging",
      "Indian food calorie counter",
      "protein tracker",
      "AI meal planner",
      "AI workout planner",
      "nutrition app",
    ],
    ogImage: "/assets/v3/og.png",
    ogImageAlt: "Macrova: Know your food. Own your day.",
  },
} as const;

export type Theme = typeof theme;
export default theme;
