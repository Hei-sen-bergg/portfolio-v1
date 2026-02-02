import { useTranslation } from "react-i18next";
import { TypewriterText } from "./ui/typewriter-text";

const Hero = () => {
    const { t } = useTranslation();

    return (
      <section className="min-h-screen flex flex-col items-center justify-center px-6 pt-20">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <div className="font-mono text-xs text-muted-foreground mb-6">
            console.log('Hello, Visitor!')
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold leading-tight">
            Senraj Ullukaran Parambil Unnirajan{" "}
            <br />
            <span className="inline-block text-4xl md:text-5xl">
              {/* <span className="text-foreground">[</span> */}
              <span className="text-muted-foreground">
              <TypewriterText
                words={[
                  t("hero.role1"),
                  t("hero.role2"),
                  t("hero.role3"),
                  t("hero.role4"),
                ]}
                className="text-muted-foreground"
                textClassName="text-muted-foreground font-normal"
                cursorClassName="bg-muted-foreground"
                typingSpeed={120}
                deletingSpeed={70}
                pauseBetweenWords={2200}
              />
              </span>
              {/* <span className="text-foreground">]</span> */}
            </span>
          </h1>
  
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {t("hero.description")}
          </p>
        </div>
      </section>
    );
  };
  
  export default Hero;
  