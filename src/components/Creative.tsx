import { Youtube, BookOpen, Plane, Dumbbell, Zap, Wrench } from "lucide-react";
import { useTranslation } from "react-i18next";

const Creative = () => {
  const { t } = useTranslation();

  const interests = [
    { icon: <BookOpen className="w-5 h-5" />, titleKey: "creative.interest1", descKey: "creative.interestDesc1" },
    { icon: <Plane className="w-5 h-5" />, titleKey: "creative.interest2", descKey: "creative.interestDesc2" },
    { icon: <Dumbbell className="w-5 h-5" />, titleKey: "creative.interest3", descKey: "creative.interestDesc3" },
    { icon: <Zap className="w-5 h-5" />, titleKey: "creative.interest4", descKey: "creative.interestDesc4" },
    { icon: <Wrench className="w-5 h-5" />, titleKey: "creative.interest5", descKey: "creative.interestDesc5" },
  ];

  return (
    <section id="creative" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="space-y-12">
          {/* YouTube Channel */}
          <div className="bg-secondary/50 border border-border rounded-lg p-6 sm:p-8">
            <div className="flex items-start gap-4 mb-4">
              
              <div className="flex-1">
                <h3 className="text-lg sm:text-xl font-semibold mb-2">{t("creative.youtube")}</h3>
                <p className="text-sm sm:text-base text-muted-foreground mb-4">
                  {t("creative.youtubeDesc")}
                </p>
                <a
                  href="https://www.youtube.com/channel/UCxS2eviWvGxhSEYcdNPonAg"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded text-red-500 hover:bg-red-500/10 transition-colors text-sm font-medium"
                >
                  <Youtube className="w-4 h-4" />
                  {t("creative.watchChannel")}
                </a>
              </div>
            </div>
          </div>

          {/* Interests */}
          <div>
            <h3 className="text-xl sm:text-2xl font-semibold mb-6">{t("creative.interestsTitle")}</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {interests.map((interest, index) => (
                <div key={index} className="p-4 rounded-lg border border-border hover:border-accent/50 transition-colors">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-accent/20 flex items-center justify-center shrink-0 text-accent">
                      {interest.icon}
                    </div>
                    <div>
                      <h4 className="font-semibold text-sm mb-1">{t(interest.titleKey)}</h4>
                      <p className="text-xs text-muted-foreground">{t(interest.descKey)}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Creative;
