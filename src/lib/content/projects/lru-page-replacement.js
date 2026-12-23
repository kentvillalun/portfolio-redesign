export const content = {
  name: "LRU Page Replacement",
  eyebrows: ["Class Project", "Education", "WEB"],
  description:
    "Memory paging simulator that marks each page as a hit or fault, frame by frame.",
  stacks: ["React", "Tailwind CSS"],
  links: [
    {
      name: "Live link",
      href: "https://lru-page-replacement-alg.vercel.app/",
    },
    {
      name: "GitHub",
      href: "https://github.com/kentvillalun/lru-page-replacement-alg",
    },
  ],
  role: "Lead developer in a group project for an operating systems class, integrating my teammates' logic.",
  for: "Students learning how page replacement works.",
  screenshots: [
    {
      title: "01 Setup",
      href: "/projects/lru-page-replacement/lru-page-replacement-1-setup.jpg",
      landscape: true,
    },
    {
      title: "02 Reference string",
      href: "/projects/lru-page-replacement/lru-page-replacement-2-reference-string.jpg",
      landscape: true,
    },
    {
      title: "03 Frame table",
      href: "/projects/lru-page-replacement/lru-page-replacement-3-frame-table.jpg",
      landscape: true,
    },
  ],
  sections: [
    {
      title: "How it works",
      listTag: "ol",
      items: [
        "Enter a reference string, the order in which pages are requested, using numbers or letters.",
        "Run it. The app uses 3 memory frames.",
        "For each request, the app checks whether the page is already in a frame. If it is, that is a hit.",
        "If it is not, that is a page fault. When the frames are full, the app replaces the page that was used least recently.",
        "Follow the page frame table step by step, and check the totals for page faults and page hits.",
      ],
    },
  ],
};
