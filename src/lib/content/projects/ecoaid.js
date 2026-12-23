export const content = {
  name: "Ecoaid",
  eyebrows: ["Capstone", "Environment", "PWA"],
  description:
    "Barangay recycling app with pickup requests, points for every kilo, and rewards residents can claim.",
  stacks: [
    "Next.js",
    "Tailwind",
    "Express",
    "PostgreSQL",
    "Prisma",
    "Claude API",
  ],
  links: [
    {
      name: "Landing page",
      href: "https://ecoaid-app.vercel.app/",
    },
    {
      name: "GitHub",
      href: "https://github.com/kentvillalun/ecoaid",
    },
  ],
  role: "Led a four-person capstone team as full stack developer.",
  for: "Barangay officials and the residents they serve.",
  screenshots: [
    {
      title: "01 Your points",
      href: "/projects/ecoaid/01-your-points.png",
    },
    {
      title: "02 Snap to identify",
      href: "/projects/ecoaid/02-snap-to-identify.png",
    },
    {
      title: "03 Request a pickup",
      href: "/projects/ecoaid/03-request-a-pickup.png",
    },
    {
      title: "04 Redeem rewards",
      href: "/projects/ecoaid/04-redeem-rewards.png",
    },
    {
      title: "05 See the standings",
      href: "/projects/ecoaid/05-see-the-standings.png",
    },
    {
      title: "06 Barangay updates",
      href: "/projects/ecoaid/06-barangay-updates.png",
    },
    {
      title: "07 Barangay dashboard",
      href: "/projects/ecoaid/07-barangay-dashboard.png",
    },
    {
      title: "08 Barangay redemption",
      href: "/projects/ecoaid/08-barangay-redemption.png",
    },
    {
      title: "09 Barangay funds",
      href: "/projects/ecoaid/09-barangay-funds.png",
    },
    {
      title: "10 Barangay reports",
      href: "/projects/ecoaid/10-barangay-reports.png",
    },
  ],
  sections: [
    {
      title: "Problem and solution",
      solutionIndex: 3,
      paragraphs: [
        "Recyclables often go to waste even though they still have value.",
        "Our first plan was for the collectors who go door to door looking for recyclables. With fuel so expensive, we wanted to save them the trip with an app that shows which households already have something to sell.",
        "Then we surveyed collectors in our area. Many of them don't have steady access to a smartphone. Some sell or pawn their phones for quick cash just to get through the day. An app that depends on a phone would leave out the people it was built for, so that plan was a dead end.",
        "We turned to barangays instead. They already handle waste for their residents and have staff who can run a program.",
        "Staff run redemption programs, residents request a pickup with a photo, and stock, sales and funds are tracked in one place.",
      ],
    },
    {
      title: "Challenges and What I learned",
      listTag: "ul",
      items: [
        {
          name: "Balances that can't drift.",
          description:
            "Points are never stored, only computed from transactions.",
        },
        {
          name: "No leaks between barangays.",
          description: "Every lookup is scoped to one barangay.",
        },
        {
          name: "A login that broke across two hosts.",
          description: "Fixed by proxying API calls through the frontend.",
        },
      ],
    },
    {
      title: "Results",
      paragraphs: [
        "Built, deployed and tested with real barangay officials. Ecoaid is now implemented in a partner barangay, and the university has partnered with that barangay through a memorandum of agreement.",
      ],
    },
  ],
};
