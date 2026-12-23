export const content = {
  name: "Busina",
  eyebrows: ["IoT", "Transport", "PWA"],
  description:
    "Live bus tracking for provincial highway commuters, with free seat counts and alerts for when to leave.",
  stacks: [
    "Next.js",
    "Tailwind CSS",
    "Express",
    "PostgreSQL",
    "Prisma",
    "ESP32",
  ],
  links: [
    {
      name: "Landing page",
      href: "https://gobusina.vercel.app/",
    },
    {
      name: "GitHub",
      href: "https://github.com/kentvillalun/busina",
    },
  ],
  role: "Software lead in a three-person team, from the requirements to the app, server and API.",
  for: "Commuters waiting along a highway with no bus stops, and the operators of the buses.",
  screenshots: [
    {
      title: "01 See your bus",
      href: "/projects/busina/01-see-your-bus.png",
    },
    {
      title: "02 Free seat",
      href: "/projects/busina/02-free-seat.png",
    },
    {
      title: "03 Compare",
      href: "/projects/busina/03-compare.png",
    },
    {
      title: "04 Boarding spot",
      href: "/projects/busina/04-boarding-spot.png",
    },
    {
      title: "05 Alerts",
      href: "/projects/busina/05-alerts.png",
    },
    {
      title: "06 Signal lost",
      href: "/projects/busina/06-signal-lost.png",
    },
    {
      title: "07 Drivers",
      href: "/projects/busina/07-drivers.png",
    },
    {
      title: "08 Operators",
      href: "/projects/busina/08-operators.png",
    },
    {
      title: "09 Crew",
      href: "/projects/busina/09-crew.png",
    },
  ],
  sections: [
    {
      title: "Problem and solution",
      solutionIndex: 2,
      paragraphs: [
        "I commute a lot, so I know this problem first hand. You wait roadside in the heat with no way to tell when a bus is coming or whether it will have a seat.",
        "Busina began as a crowdsourced idea of mine, with commuters reporting buses from their phones. I shelved it because I doubted people would keep tapping their phones while they wait.",
        "So we put the tracking on the bus itself, with GPS and sensors.",
        "Seat sensors show which seats are free, so you know your chances of getting one before the bus arrives. Two infrared sensors at the door count who boards and who gets off. Commuters pin a spot on the map and choose 5, 10 or 15 minutes, and the app sends a leave-now alert when the bus is that far away.",
      ],
    },
    {
      title: "Challenges and What I learned",
      listTag: "ul",
      items: [
        {
          name: "A wrong hardware order.",
          description:
            "We planned to test on real bus seats, but ordered one weight sensor instead of four. We built a miniature bus instead, and I learned to stay flexible and look for alternatives.",
        },
        {
          name: "Building before the hardware.",
          description:
            "The IoT part wasn't ready, so I wrote simulators that sent mock data to the API and kept the app moving.",
        },
        {
          name: "GPS that jumps around.",
          description:
            "Raw readings drift, so each position is snapped onto the route line. That keeps buses on the road and steadies the arrival estimate.",
        },
        {
          name: "Honest counts.",
          description:
            "The two door sensors tell boarding from getting off by which one triggers first. Seat sensors and passenger counts are kept separate, so the app never claims more than the sensors know.",
        },
      ],
    },
    {
      title: "Results",
      paragraphs: [
        "Champion, IoT Application Development category, 15th IT Skills Olympics, among 20+ competing teams.",
      ],
    },
  ],
};
