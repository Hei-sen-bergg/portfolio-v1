import { useTranslation } from "react-i18next";

const Skills = () => {
  const { t } = useTranslation();

  const itSkills = [
    // Languages & Core
    "JavaScript (ES6+)",
    "TypeScript",
    "HTML5",
    "CSS3",
    "Python (Basic)",
    
    // Frontend
    "React.js",
    "Next.js",
    "Tailwind CSS",
    "Bootstrap",
    "Radix UI",
    "shadcn/ui",
    
    // State Management & Data
    "Redux",
    "Zustand",
    "React Query",
    "TanStack React Query",
    "Axios",
    "Socket.io",
    "WebSocket",
    
    // Backend & APIs
    "Node.js",
    "Express.js",
    "REST APIs",
    "RESTful APIs",
    "API Integration",
    
    // Databases & CMS
    "MongoDB",
    "Mongoose",
    "MySQL",
    "Firebase",
    "Storyblok",
    "Sanity",
    
    // Security & Validation
    "Authentication & Authorization",
    "Express Mongo Sanitize",
    "Express Rate Limiter",
    "Helmet.js",
    "Zod",
    
    // DevOps & Tools
    "Git",
    "GitHub",
    "Version Control",
    "AWS",
    "Vercel",
    "ESLint & Prettier",
    
    // Architecture & Patterns
    "Component-Based Architecture",
    "Middleware Chain Pattern",
    "Data Visualization",
    "Web Standards",
    "SEO",
  ];

  const professionalSkills = [
    // Communication
    "Communication",
    "Interpersonal Skills",
    "Written Communication",
    "Verbal Communication",
    
    // Customer Service
    "Customer Service Management",
    "Online Support",
    "Chat Support",
    "Phone Etiquette",
    "Customer Service Operations",
    
    // Sales & Negotiation
    "Negotiation",
    "Cold Calling",
    "Follow-Up Sales Activity",
    "B2C Sales",
    "Business Process Outsourcing (BPO)",
    
    // Leadership & Management
    "Team Leadership",
    "Project Management",
    "Software Project Management",
    "Project Planning",
    "Project Delivery",
    
    // Business & Operations
    "Business Process Outsourcing",
    "Organization Skills",
    "Escalation Process",
    "Refunds",
    "Attention to Detail",
    
    // Creative & Media
    "Video Editing",
    "Photography",
    "Filmmaker",
    "Content Creation",
    "Digital Marketing",
    
    // Soft Skills
    "Problem-Solving",
    "Debugging",
    "Clean Coding",
    "Computer Literacy",
    "System Troubleshooting",
  ];

  const SkillBadge = ({ skill }: { skill: string }) => (
    <span className="inline-block px-3 py-1.5 rounded-full text-xs font-medium bg-accent/10 text-accent border border-accent/20 hover:border-accent/50 transition-colors">
      {skill}
    </span>
  );

  return (
    <section id="skills" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center gap-4 mb-12">
          <span className="section-number">06</span>
          <div className="h-px flex-1 bg-border" />
          <span className="code-tag">skills.json</span>
        </div>

        <div className="space-y-12">
          {/* IT Skills */}
          <div>
            <h3 className="text-2xl font-bold mb-2">{t("skills.technical")}</h3>
            <p className="text-sm text-muted-foreground mb-6">{t("skills.technicalDesc")}</p>
            <div className="flex flex-wrap gap-2">
              {itSkills.map((skill, index) => (
                <SkillBadge key={index} skill={skill} />
              ))}
            </div>
          </div>

          {/* Professional Skills */}
          <div>
            <h3 className="text-2xl font-bold mb-2">{t("skills.professional")}</h3>
            <p className="text-sm text-muted-foreground mb-6">{t("skills.professionalDesc")}</p>
            <div className="flex flex-wrap gap-2">
              {professionalSkills.map((skill, index) => (
                <span
                  key={index}
                  className="inline-block px-3 py-1.5 rounded-full text-xs font-medium bg-secondary text-muted-foreground border border-border hover:border-foreground/20 transition-colors"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
