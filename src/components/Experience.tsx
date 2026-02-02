import { useTranslation } from "react-i18next";

interface Experience {
  company: string;
  role: string;
  period: string;
  descriptionKey: string[];
  location?: string;
}

const experiences: Experience[] = [
  {
    company: "RWTH Aachen University",
    role: "experience.role1",
    period: "October 2025 - Present",
    location: "Aachen, Germany",
    descriptionKey: ["experience.desc1.1"],
  },
  {
    company: "One Team Solutions EdTech Pvt Ltd",
    role: "experience.role2",
    period: "December 2024 - Present",
    location: "Kochi, India",
    descriptionKey: [
      "experience.desc2.1",
      "experience.desc2.2",
      "experience.desc2.3",
    ],
  },
  {
    company: "TGH Technologies",
    role: "experience.role3",
    period: "October 2024 - February 2024",
    location: "Kochi, India",
    descriptionKey: [
      "experience.desc3.1",
      "experience.desc3.2",
      "experience.desc3.3",
      "experience.desc3.4",
      "experience.desc3.5",
      "experience.desc3.6",
    ],
  },
  {
    company: "One Team Solutions EdTech Pvt Ltd",
    role: "experience.role4",
    period: "May 2024 - July 2024",
    location: "Kochi, India",
    descriptionKey: [
      "experience.desc4.1",
      "experience.desc4.2",
      "experience.desc4.3",
    ],
  },
  {
    company: "Sutherland Global Services",
    role: "experience.role5",
    period: "February 2022 - May 2023",
    location: "Kochi, India",
    descriptionKey: [
      "experience.desc5.1",
      "experience.desc5.2",
      "experience.desc5.3",
    ],
  },
  {
    company: "Sutherland Global Services",
    role: "experience.role6",
    period: "April 2021 - February 2022",
    location: "Kochi, India",
    descriptionKey: [
      "experience.desc6.1",
      "experience.desc6.2",
      "experience.desc6.3",
      "experience.desc6.4",
    ],
  },
  {
    company: "BYJU'S Think and Learn Private Limited",
    role: "experience.role7",
    period: "September 2020 - November 2020",
    location: "Bangalore, India",
    descriptionKey: [
      "experience.desc7.1",
      "experience.desc7.2",
      "experience.desc7.3",
    ],
  },
];

const Experience = () => {
  const { t } = useTranslation();

  return (
    <section id="experience" className="py-24 px-6 ">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center gap-4 mb-12">
          <span className="section-number">02</span>
          <div className="h-px flex-1 bg-border" />
          <span className="code-tag">experience.json</span>
        </div>

        <div className="space-y-12">
          {experiences.map((exp, index) => (
            <div key={index} className="border-l-2 border-border pl-6 relative">
              <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-accent ring-2 ring-border" />

              <div className="space-y-3">
                <div className="flex flex-col md:flex-row md:items-baseline md:justify-between gap-2">
                  <div>
                    <h3 className="text-xl font-semibold">{t(exp.role)}</h3>
                    <p className="text-muted-foreground">{exp.company}</p>
                    {exp.location && <p className="text-xs text-muted-foreground">{exp.location}</p>}
                  </div>
                  <span className="font-mono text-xs text-muted-foreground">{exp.period}</span>
                </div>

                <ul className="space-y-2 text-muted-foreground text-sm list-disc pl-5">
                  {exp.descriptionKey.map((key, itemIndex) => (
                    <li key={itemIndex}>{t(key)}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
