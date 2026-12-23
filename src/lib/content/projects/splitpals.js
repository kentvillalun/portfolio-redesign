export const content = {
  name: "SplitPals",
  eyebrows: ["Side Project", "Finance", "PWA"],
  description:
    "Split a group bill by who ordered what, then send each person their share.",
  stacks: [
    "Next.js",
    "Supabase",
    "Tailwind CSS",
    "Framer Motion",
    "Claude API",
  ],
  links: [
    {
      name: "Landing page",
      href: "https://splitpals-ph.vercel.app/",
    },
    {
      name: "GitHub",
      href: "https://github.com/kentvillalun/splitpals",
    },
    {
      name: "AppBuildersPH",
      href: "https://appbuildersph.com/apps/splitpals",
    },
  ],
  role: "Solo project, built fast with heavy AI assistance.",
  for: "Groups of friends who split bills, especially when one person pays first.",
  screenshots: [
    {
      title: "01 Pay what you ordered",
      href: "/projects/splitpals/01-pay-what-you-ordered.png",
    },
    {
      title: "02 Snap it, split it",
      href: "/projects/splitpals/02-snap-it-split-it.png",
    },
    {
      title: "03 Why a corgi",
      href: "/projects/splitpals/03-why-a-corgi.png",
    },
    {
      title: "04 Who had the kimchi",
      href: "/projects/splitpals/04-who-had-the-kimchi.png",
    },
    {
      title: "05 Send each share",
      href: "/projects/splitpals/05-send-each-share.png",
    },
    {
      title: "06 Get paid back",
      href: "/projects/splitpals/06-get-paid-back.png",
    },
    {
      title: "07 Spot unpaid bills",
      href: "/projects/splitpals/07-spot-unpaid-bills.png",
    },
    {
      title: "08 Type it in",
      href: "/projects/splitpals/08-type-it-in.png",
    },
  ],
  sections: [
    {
      title: "Problem and solution",
      solutionIndex: 1,
      paragraphs: [
        "When my friends and I hung out, one person usually paid, and asking for the money later felt awkward. People forgot, or couldn't remember how much they owed.",
        "So I built SplitPals, which splits the bill by who ordered what and sends each person their share.",
        "It scans the receipt with the Claude API, splits each item between people including shared items, and turns the bill into a receipt image you can send.",
      ],
    },
    {
      title: "What I learned",
      paragraphs: [
        "I wanted to ship quickly, so I let AI write most of the code. It worked until something broke.",
        "Debugging code I hadn't written meant studying the codebase first, and every new feature risked a refactor of the whole thing.",
        "That's when I learned you have to own your code, even when AI writes it. Now I plan the structure first, write the core logic myself and review every change.",
      ],
    },
    {
      title: "Results",
      paragraphs: [
        "Live on Vercel, soft-launched on social media, and now used by people beyond me.",
      ],
    },
  ],
};
