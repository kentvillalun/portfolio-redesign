export const content = {
  name: "EcoLink",
  eyebrows: ["Class Project", "IoT", "WEB"],
  description:
    "An IoT prototype that reads soil moisture and tracks water flow, with a web dashboard for the readings.",
  stacks: ["ESP32", "Next.js", "Tailwind CSS", "Express", "PostgreSQL", "Prisma"],
  links: [
     {
      name: "Live link",
      href: "https://ecolinkapp.vercel.app/",
    },
    {
      name: "GitHub",
      href: "https://github.com/kentvillalun/ecolink",
    },
  ],
  role: "Software developer in a group IoT class project. I built the frontend and backend and wired most of the components, and a teammate wrote the firmware.",
  for: "Small farms that want to use less water.",
  screenshots: [
    {
      title: "01 Know when to water",
      href: "/projects/ecolink/01-know-when-to-water.png",
    },
    {
      title: "02 Soil, live",
      href: "/projects/ecolink/02-soil-live.png",
    },
    {
      title: "03 Watch the flow",
      href: "/projects/ecolink/03-watch-the-flow.png",
    },
    {
      title: "04 Count every litre",
      href: "/projects/ecolink/04-count-every-litre.png",
    },
    {
      title: "05 Every watering logged",
      href: "/projects/ecolink/05-every-watering-logged.png",
    },
    {
      title: "06 You start the pump",
      href: "/projects/ecolink/06-you-start-the-pump.png",
    },
    {
      title: "07 No signal",
      href: "/projects/ecolink/07-no-signal.png",
    },
    {
      title: "08 Soil to phone",
      href: "/projects/ecolink/08-soil-to-phone.png",
    },
  ],
  sections: [
    {
      title: "Problem and solution",
      solutionIndex: 1,
      paragraphs: [
        "Crops are often watered by habit, not by what the soil needs, and used water is rarely reused.",
        "So we built a prototype that measures the soil first and tracks the water it uses.",
        "A soil moisture sensor shows when the soil is dry. A humidity sensor reads the air. A flow sensor measures how many liters pass in a set time. The readings go to a web dashboard.",
      ],
    },
    {
      title: "What I learned",
      listTag: "ul",
      items: [
        {
          name: "Wiring IoT parts.",
          description:
            "Connecting sensors and a pump to an ESP32 on a breadboard with jumper wires.",
        },
        {
          name: "Assembling the build.",
          description:
            "Putting the parts together with my teammates, with plastic bottles as the water tank.",
        },
      ],
    },
    {
      title: "Result",
      paragraphs: [
        "Submitted as a class project. The prototype reads soil moisture and humidity, measures water flow and shows the readings on a web dashboard. The pump is switched on by hand with a jumper wire, because we lacked the part needed for automatic watering.",
      ],
    },
  ],
};
