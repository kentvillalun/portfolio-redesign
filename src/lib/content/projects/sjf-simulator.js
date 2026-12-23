export const content = {
  name: "SJF Scheduling Simulator",
  eyebrows: ["Class Project", "Education", "WEB"],
  description:
    "A web CPU scheduling simulator that draws the Gantt chart and shows the math behind each average.",
  stacks: ["React", "Tailwind CSS"],
  links: [
    {
      name: "Live link",
      href: "https://sjf-scheduling-simulator.vercel.app/",
    },
    {
      name: "GitHub",
      href: "https://github.com/kentvillalun/sjf-scheduling-simulator",
    },
  ],
  role: "Lead developer in a group project for an operating systems class. I built the interface, planned the project structure and integrated my teammates' scheduling logic.",
  for: "Students learning how CPU scheduling works.",
  screenshots: [
    {
      title: "01 Setup",
      href: "/projects/sjf-simulator/sjf-simulator-1-setup.jpg",
      landscape: true,
    },
    {
      title: "02 Process details",
      href: "/projects/sjf-simulator/sjf-simulator-2-process-details.jpg",
      landscape: true,
    },
    {
      title: "03 Gantt chart",
      href: "/projects/sjf-simulator/sjf-simulator-3-gantt-chart.jpg",
      landscape: true,
    },
    {
      title: "04 Averages",
      href: "/projects/sjf-simulator/sjf-simulator-4-averages.jpg",
      landscape: true,
    },
  ],
  sections: [
    {
      title: "How it works",
      listTag: "ol",
      items: [
        "Enter how many processes you want to simulate.",
        "Fill in a name, burst time and arrival time for each one.",
        "Run it. The app picks the arrived process with the shortest burst time and runs it to the end, then picks the next.",
        "Read the Gantt chart to see the order the processes ran in.",
        "Check CPU utilization, throughput, and average turnaround and waiting time, with the formula and the working shown for every process.",
      ],
    },
    {
      title: "What I learned",
      paragraphs: [
        "Working with my teammates' code taught me how to bring other people's work into one codebase, how to split tasks and how to keep a team moving. It also strengthened my React and Tailwind CSS.",
      ],
    },
  ],
};
