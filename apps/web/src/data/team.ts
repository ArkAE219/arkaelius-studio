export interface TeamMember {
  name: string;
  role: string;
  initials: string;
  focus: string;
}

export const teamMembers: TeamMember[] = [
  {
    name: "Akshay Ahire",
    role: "CEO",
    initials: "AA",
    focus: "Company vision, client partnerships, and strategic direction.",
  },
  {
    name: "Mayur Ahire",
    role: "Co-Founder & Developer",
    initials: "MA",
    focus: "Full-stack architecture, AI engineering, and product delivery.",
  },
  {
    name: "Nilesh",
    role: "Co-Founder, Management & Marketing",
    initials: "N",
    focus: "Operations, project management, and growth strategy.",
  },
];
