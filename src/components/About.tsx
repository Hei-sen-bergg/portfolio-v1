import { useTranslation } from "react-i18next";
import resume from "../assets/Senraj_UllukaranParambiUnnirajan_cv.pdf";
import Marquee from "./Marquee";

const About = () => {
  const { t } = useTranslation();

  return (
      <section id="about" className="pt-16 pb-12 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-1.5 sm:gap-2 md:gap-4 mb-6 sm:mb-8 md:mb-12">
            <span className="section-number text-[10px] sm:text-xs md:text-sm whitespace-nowrap">01</span>
            <div className="h-px flex-1 bg-border min-w-0" />
            <span className="code-tag text-[9px] sm:text-[10px] md:text-xs whitespace-nowrap">about.json</span>
          </div>
  
          <div className="grid md:grid-cols-2 gap-6 sm:gap-8 md:gap-12 lg:gap-16">
            <div className="min-w-0">
              <h2 className="text-xl sm:text-2xl md:text-3xl font-bold mb-3 sm:mb-4 md:mb-6">{t("about.title")}</h2>
              <div className="space-y-2.5 sm:space-y-3 md:space-y-4 text-muted-foreground text-sm sm:text-base leading-relaxed">
                <p>
                  {t("about.description1")}
                </p>
                <p>
                  {t("about.description2")}
                </p>
                <p>
                  {t("about.description3")}
                </p>
              </div>
              <div className="mt-4 sm:mt-5 md:mt-6 bg-secondary rounded-md w-fit max-w-full">
                <a
                  href={resume}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center px-3 sm:px-4 py-1.5 sm:py-2 rounded bg-primary text-primary-foreground hover:opacity-90 transition text-xs sm:text-sm md:text-base whitespace-nowrap"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    className="mr-1.5 sm:mr-2 h-3 w-3 sm:h-4 sm:w-4 shrink-0"
                    aria-hidden="true"
                  >
                    <path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7-10-7-10-7Z" />
                    <circle cx="12" cy="12" r="3" />
                  </svg>
                  <span className="truncate">{t("about.viewResume")}</span>
                </a>
              </div>
            </div>
  
            <div className="min-w-0 mt-6 md:mt-0">
              <h3 className="text-base sm:text-lg md:text-xl font-semibold mb-3 sm:mb-4 md:mb-6">{t("about.techStack")}</h3>
              <div className="space-y-2.5 sm:space-y-3 md:space-y-4">
                <div>
                  <div className="code-tag mb-1.5 sm:mb-2 w-fit text-[9px] sm:text-[10px] md:text-xs whitespace-nowrap">{t("about.programmingLanguages")}</div>
                  <Marquee
                    items={[
                      "JavaScript (ES6+)",
                      "TypeScript",
                      "HTML5",
                      "CSS3",
                    ]}
                    initialDuplicates={0}
                  />
                </div>
  
                <div>
                  <div className="code-tag mb-1.5 sm:mb-2 w-fit text-[9px] sm:text-[10px] md:text-xs whitespace-nowrap">{t("about.frontendUI")}</div>
                  <Marquee
                    items={[
                      "React.js",
                      "Next.js",
                      "Tailwind CSS",
                      "Bootstrap",
                      "Framer Motion",
                      "Zustand",
                      "Redux",
                      "Shadcn",
                      "Gsap"
                    ]}
                    initialDuplicates={2}
                  />
                </div>
  
                <div>
                  <div className="code-tag mb-1.5 sm:mb-2 w-fit text-[9px] sm:text-[10px] md:text-xs whitespace-nowrap">{t("about.backendAPIs")}</div>
                  <Marquee
                    items={[
                      "Node.js",
                      "Express.js",
                      "Socket.io",
                      "RESTful APIs",
                      "Prisma ORM",
                      "Vercel",
                      "Render"
                    ]}
                    initialDuplicates={2}
                  />
                </div>

                <div>
                  <div className="code-tag mb-1.5 sm:mb-2 w-fit text-[9px] sm:text-[10px] md:text-xs whitespace-nowrap">{t("about.databasesServices")}</div>
                  <Marquee
                    items={[
                      "MongoDB",
                      "MySQL",
                      "Firebase",
                      "Razorpay",
                      "Cloudinary",
                      "Stripe",
                      "AWS",
                      "Railway"
                    ]}
                    initialDuplicates={2}
                  />
                </div>

                <div>
                  <div className="code-tag mb-1.5 sm:mb-2 w-fit text-[9px] sm:text-[10px] md:text-xs whitespace-nowrap">{t("about.toolsPlatforms")}</div>
                  <Marquee
                    items={[
                      "Git",
                      "Postman",
                      "Storyblok CMS",
                      "WebSocket",
                      "JWT",
                      "Github"

                    ]}
                    initialDuplicates={2}
                  />
                </div>

                <div>
                  <div className="code-tag mb-1.5 sm:mb-2 w-fit text-[9px] sm:text-[10px] md:text-xs whitespace-nowrap">{t("about.languages")}</div>
                  <Marquee
                    items={[
                      "Malayalam (Native)",
                      "English (Full Professional)",
                      "German (Basic Communication)",
                      "Hindi (Professional Working)",
                      "Tamil (Basic Communication)"
                    ]}
                    initialDuplicates={2}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* B.Tech Project Section */}
          <div className="mt-12 pt-12 border-t border-border">
            <h3 className="text-lg sm:text-xl font-semibold mb-4">{t("about.academicResearch")}</h3>
            <div className="bg-secondary/50 border border-border rounded-lg p-4 sm:p-6">
              <h4 className="font-semibold text-sm sm:text-base mb-2">{t("about.batchesis")}</h4>
              <p className="text-xs sm:text-sm text-muted-foreground mb-3">B.Tech Mechanical Engineering Project</p>
              <ul className="space-y-2 text-muted-foreground text-xs sm:text-sm list-disc pl-5">
                <li>Evaluated mustard seed oil as sustainable alternative to petroleum-based lubricants</li>
                <li>Achieved 15% improvement in friction reduction using pin-on-disc tribometer</li>
                <li>Performed SEM imaging analysis demonstrating effectiveness under high-temperature conditions</li>
                <li>Proposed eco-friendly solution reducing environmental impact by 20% in industrial applications</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    );
  };
  
export default About;
  