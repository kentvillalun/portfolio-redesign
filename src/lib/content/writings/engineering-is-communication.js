export const sections = [
  {
    paragraphs: [
      "When people talk about what makes a good software engineer, the conversation usually centers on the technical side: system design, clean architecture, the right tool for the right problem. All of that matters. But a project I worked on recently reminded me that none of it means much if you can't communicate it to the person who actually needs it built.",
      "The project itself did not involve writing a single line of production code. A group of students preparing for an academic proposal wanted to build a ride hailing application themselves and reached out to me for advice on how to get started. What followed taught me more about the engineering role than most of the actual coding I had done up to that point.",
    ],
  },
  {
    heading: "Explaining technical reality clearly",
    paragraphs: [
      "The first thing I had to do was explain something that seemed obvious to me but was not obvious to them at all. They wanted to demo the app on an actual phone during their presentation, treating that as something you could simply switch on. I had to explain that it does not work that way, that even sharing it with a handful of people still requires it to be properly built and deployed if it needs to actually function, and that a ride hailing app specifically is not something to take lightly. It needs real time tracking, maps integration, and the ability to handle many users reliably, which meant real time and real cost to get right, more than they had budgeted for at their stage.",
      "Once I explained it clearly, they understood it without much trouble. What mattered more was making sure the explanation actually served them, not just proving what I knew. My job in that moment was to help them make a good decision, not to show off technical depth. So I recommended they prototype the idea first, designing the actual screens and flows and using screenshots and short clips to present the concept, letting them show their idea clearly without spending money they did not need to spend yet.",
      "They took that advice, and I did not hear from them for a few weeks. When they came back, they wanted to move forward and have the prototype actually built.",
    ],
  },
  {
    heading: "Leading when the other person cannot tell you what they need",
    paragraphs: [
      "I expected the next conversation, the one where we defined scope, to be mostly me listening while they told me exactly what they wanted. It went the opposite way. They told me this was not their area of expertise and asked what I thought the application should include.",
      "That put me in a different position than I expected. I had to draw on what I already understood about how applications like this typically work, propose a direction based on that understanding, and then ask enough questions to narrow it down to something that actually fit their specific needs rather than my assumptions about them. Looking back, I do not think they had a fully formed picture of what they wanted going in, and that is not a flaw on their part. Most people outside a technical field do not think in terms of screens, flows, and features. Part of the engineer's job is closing that gap, not waiting for someone to hand you a finished specification that rarely exists.",
    ],
  },
  {
    heading: "Treating feedback as a loop, not a single checkpoint",
    paragraphs: [
      "Once the actual build was underway, I made a habit of sending progress along the way rather than waiting until everything was finished. I would ask whether the concept or the layout felt right, take whatever suggestions came back, and revise before moving forward. We repeated that cycle until the result matched what they actually had in mind, not just what I personally thought looked good.",
      "This is the part of the process I think gets underrated in how people talk about engineering skill. Iterating with the person you are building for is not a soft extra step layered on top of the real work. It is one of the fundamentals of building something well, because the person who has to live with the result is the only one who can tell you whether it actually fits.",
    ],
  },
  {
    heading: "What this changed for me",
    paragraphs: [
      "Before this project, I thought of communication as something that supported the technical work, a nice skill to have alongside the real substance of engineering. I do not see it that way anymore. Explaining something clearly, asking the right questions when the requirements are not handed to you, and treating feedback as an ongoing conversation rather than a formality are not separate from good engineering. They are part of what makes the technical work actually useful to the people it is meant for.",
      "That is the kind of engineer I am working toward becoming, one who can design a good system and also make sure the people relying on it actually get what they need from it.",
    ],
  },
];
