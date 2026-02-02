export interface Project {
  name: string;
  description: string;
  descriptionKey: string;
  tech: string[];
  github?: string;
  demo?: string;
  category?: "Personal" | "Client" | "Mini";
  clientProject?: boolean;
}

interface RawProject {
  id: string;
  name: string;
  description: string;
  descriptionKey: string;
  tools: string;
  website: string;
  github?: string;
  category?: "Personal" | "Client" | "Mini";
  clientProject?: boolean;
}

const rawProjects: RawProject[] = [
  // Featured Projects - First 4
  {
    id: "0",
    name: "FindUs",
    description:
      "Full-stack MERN app helping travelers find accommodation and connect with hosts. Features real-time chat with Socket.io, map integration with Leaflet, JWT authentication, and community-building functionality.",
    descriptionKey: "projects.findus.desc",
    tools: "MongoDB, Express, React, Node.js, Prisma ORM, JWT, Leaflet, Cloudinary, Zustand, Socket.IO",
    website: "https://find-us-mern.vercel.app/",
    github: "https://github.com/Hei-sen-bergg/FindUs",
    category: "Personal",
  },
  {
    id: "1",
    name: "People Business",
    description:
      "Modern corporate website for HR consulting firm. Built with Next.js for SSR, Storyblok as headless CMS for flexible content management, and Framer Motion for smooth animations.",
    descriptionKey: "projects.peoplebusiness.desc",
    tools: "Next.js, Storyblok CMS, Framer Motion, React, TypeScript",
    website: "",
    category: "Client",
    clientProject: true,
  },
  {
    id: "2",
    name: "ProjectsMate",
    description:
      "Full-stack project management platform for 100+ concurrent users. Real-time collaboration, analytics dashboard, Socket.io messaging, and comprehensive security middleware reducing vulnerabilities by 85%.",
    descriptionKey: "projects.projectsmate.desc",
    tools: "React, Next.js, TypeScript, Node.js, Express, Socket.io, MongoDB, Firebase, Razorpay",
    website: "",
    category: "Client",
    clientProject: true,
  },
  {
    id: "3",
    name: "Searchive",
    description:
      "Job hiring platform with application tracking and API integrations. Developed collaboratively focusing on scalability and seamless user experience for employers and job seekers.",
    descriptionKey: "projects.searchive.desc",
    tools: "Next.js, Express, Node.js, React, TypeScript, MongoDB",
    website: "",
    category: "Client",
    clientProject: true,
  },

  // Additional Projects
  {
    id: "4",
    name: "Upstocks",
    description:
      "MERN inventory management app enabling seamless product and category management with JWT authentication and automatic stock tracking.",
    descriptionKey: "projects.upstocks.desc",
    tools: "MongoDB, Express, React, Node.js, JWT, Tailwind CSS",
    website: "https://stocks-mern.vercel.app/",
    github: "https://github.com/Hei-sen-bergg/upstocks",
    category: "Personal",
  },
  {
    id: "5",
    name: "Codera",
    description:
      "Dynamic responsive website with React and integrated API for user inquiry management with strong routing functionalities.",
    descriptionKey: "projects.codera.desc",
    tools: "React, API Integration, Routing, Responsive Design",
    website: "https://mini-project-react-codera.vercel.app/",
    github: "https://github.com/Hei-sen-bergg/codera",
    category: "Personal",
  },
  {
    id: "6",
    name: "Sticky Notes",
    description:
      "Interactive sticky notes application with vibrant UI and user-friendly note-taking experience.",
    descriptionKey: "projects.stickynotes.desc",
    tools: "HTML5, CSS3, Bootstrap, JavaScript",
    website: "",
    category: "Mini",
  },
  {
    id: "7",
    name: "Analog Clock",
    description:
      "Responsive analog clock displaying real-time with date information.",
    descriptionKey: "projects.analogclock.desc",
    tools: "HTML5, CSS3, JavaScript, Bootstrap",
    website: "",
    category: "Mini",
  },
];

const splitTools = (tools: string): string[] =>
  tools
    .split(",")
    .map((tool) => tool.trim().replace(/\.$/, ""))
    .filter(Boolean);

export const projects: Project[] = [...rawProjects]
  .map(({ tools, website, ...rest }) => ({
    name: rest.name,
    description: rest.description,
    descriptionKey: rest.descriptionKey,
    tech: splitTools(tools),
    github: rest.github,
    demo: website,
    category: rest.category,
    clientProject: rest.clientProject,
  }));
