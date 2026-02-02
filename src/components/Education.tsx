import { useTranslation } from "react-i18next";

interface Education {
  degreeKey: string;
  institution: string;
  period: string;
  location?: string;
  grade?: string;
  fieldKey?: string;
  highlightsKey?: string[];
}

const educationData: Education[] = [
  {
    degreeKey: "education.degree1",
    institution: "RWTH Aachen University",
    period: "October 2025 - Present",
    location: "Aachen, Germany",
    fieldKey: "education.field1",
    highlightsKey: [
      "education.highlights1.1",
      "education.highlights1.2",
      "education.highlights1.3",
    ],
  },
  {
    degreeKey: "education.degree2",
    institution: "One Team Solutions EdTech Pvt Ltd",
    period: "February 2024 - May 2024",
    location: "Kochi, India",
    fieldKey: "education.field2",
    highlightsKey: [
      "education.highlights2.1",
      "education.highlights2.2",
      "education.highlights2.3",
    ],
  },
  {
    degreeKey: "education.degree3",
    institution: "Government Engineering College, Kozhikode",
    period: "August 2016 - December 2020",
    location: "Kozhikode, India",
    grade: "6.8 CGPA",
    fieldKey: "education.field3",
    highlightsKey: [
      "education.highlights3.1",
      "education.highlights3.2",
      "education.highlights3.3",
      "education.highlights3.4",
    ],
  },
  {
    degreeKey: "education.degree4",
    institution: "HMYSS HSS Kottuvallikkad",
    period: "June 2014 - May 2016",
    location: "Kottuvallikkad, India",
    grade: "93.7%",
    fieldKey: "education.field4",
    highlightsKey: [
      "education.highlights4.1",
      "education.highlights4.2",
      "education.highlights4.3",
    ],
  },
  {
    degreeKey: "education.degree5",
    institution: "Phoenix Public School",
    period: "June 2006 - May 2014",
    location: "Thrissur, India",
    grade: "85.8%",
    fieldKey: "education.field5",
    highlightsKey: [
      "education.highlights5.1",
      "education.highlights5.2",
    ],
  },
];

const Education = () => {
  const { t } = useTranslation();

  return (
    <section id="education" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center gap-4 mb-12">
          <span className="section-number">04</span>
          <div className="h-px flex-1 bg-border" />
          <span className="code-tag">education.json</span>
        </div>

        <div className="space-y-12">
          {educationData.map((edu, index) => (
            <div key={index} className="border-l-2 border-border pl-6 relative">
              <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-accent ring-2 ring-border" />

              <div className="space-y-3">
                <div className="flex flex-col md:flex-row md:items-baseline md:justify-between gap-2">
                  <div>
                    <h3 className="text-xl font-semibold">{t(edu.degreeKey)}</h3>
                    <p className="text-muted-foreground">{edu.institution}</p>
                    {edu.location && <p className="text-xs text-muted-foreground">{edu.location}</p>}
                  </div>
                  <span className="font-mono text-xs text-muted-foreground">{edu.period}</span>
                </div>

                <div className="flex flex-wrap gap-3">
                  {edu.fieldKey && (
                    <span className="inline-block px-2 py-1 rounded text-xs bg-secondary text-muted-foreground">
                      {t(edu.fieldKey)}
                    </span>
                  )}
                  {edu.grade && (
                    <span className="inline-block px-2 py-1 rounded text-xs bg-accent/10 text-accent font-semibold">
                      {edu.grade}
                    </span>
                  )}
                </div>

                {edu.highlightsKey && (
                  <ul className="space-y-2 text-muted-foreground text-sm list-disc pl-5">
                    {edu.highlightsKey.map((key, itemIndex) => (
                      <li key={itemIndex}>{t(key)}</li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
