import { useCallback, type MouseEvent } from "react";
import { useTranslation } from "react-i18next";
import { NavLink } from "../components/NavLink";
import ThemeToggle from "./ui/ThemeToggle";
import LanguageToggle from "./LanguageToggle";
import resume from "../assets/Senraj_UllukaranParambiUnnirajan_cv.pdf";

const Navigation = () => {
  const { t } = useTranslation();

  const SECTIONS = [
    { label: t("nav.about"), id: "about" },
    { label: t("nav.experience"), id: "experience" },
    { label: t("nav.projects"), id: "projects" },
    { label: t("nav.education"), id: "education" },
    { label: t("nav.skills"), id: "skills" },
    { label: t("nav.creative"), id: "creative" },
    { label: t("nav.contact"), id: "contact" },
  ];

  const handleNavigate = useCallback((event: MouseEvent<HTMLAnchorElement>, id: string) => {
    event.preventDefault();
    const element = document.getElementById(id);

    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }

    window.history.replaceState(null, "", `${id}`);
  }, []);

  const handleHome = useCallback((event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
    window.history.replaceState(null, "", "/");
  }, []);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-sm border-b border-border">
      <div className="max-w-7xl mx-auto px-6 py-3 md:py-4 flex items-center justify-between">
        <NavLink to="/" onClick={handleHome} className="font-mono text-base md:text-lg font-semibold">
          senraj<span className="text-muted-foreground">()</span>
        </NavLink>
        
        <div className="hidden md:flex items-center gap-8">
          {SECTIONS.map((section) => (
            <NavLink
              key={section.id}
              to={`/#${section.id}`}
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              activeClassName="text-foreground"
              onClick={(event) => handleNavigate(event, section.id)}
            >
              {section.label}
            </NavLink>
          ))}
        </div>

        <div className="flex items-center gap-3 md:gap-4">
          <LanguageToggle />
          <a
            href={resume}
            target="_blank"
            rel="noopener noreferrer"
            className="block font-mono text-sm text-foreground hover:underline cursor-pointer"
          >
            {t("nav.resume")}
          </a>
          <ThemeToggle />
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
