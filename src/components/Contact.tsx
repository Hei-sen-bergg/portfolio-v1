import { Github, Mail, Linkedin, Phone } from "lucide-react";
import { useTranslation } from "react-i18next";

const Contact = () => {
  const { t } = useTranslation();

  return (
    <section id="contact" className="pt-16 pb-12 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center gap-4 mb-12">
          <span className="section-number">07</span>
          <div className="h-px flex-1 bg-border" />
          <span className="code-tag">contact.json</span>
        </div>

        <div className="max-w-2xl">
          <h2 className="text-3xl font-bold mb-6">{t("contact.title")}</h2>
          <p className="text-muted-foreground mb-8">
            {t("contact.description")}
          </p>

          <div className="space-y-4">
            <a
              href="mailto:senrajshekar98@gmail.com"
              className="flex items-center gap-3 text-foreground hover:text-muted-foreground transition-colors group"
            >
              <div className="w-12 h-12 rounded-lg bg-secondary flex items-center justify-center group-hover:bg-accent group-hover:text-accent-foreground transition-colors">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <div className="text-sm text-muted-foreground">{t("contact.email")}</div>
                <div className="font-medium">senrajshekar98@gmail.com</div>
              </div>
            </a>

            <a
              href="tel:+918157985701"
              className="flex items-center gap-3 text-foreground hover:text-muted-foreground transition-colors group"
            >
              <div className="w-12 h-12 rounded-lg bg-secondary flex items-center justify-center group-hover:bg-accent group-hover:text-accent-foreground transition-colors">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <div className="text-sm text-muted-foreground">{t("contact.phone")}</div>
                <div className="font-medium">+91 8157985701</div>
              </div>
            </a>

            <div className="flex gap-4 pt-4">
              <a
                href="https://github.com/Hei-sen-bergg"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-lg bg-secondary flex items-center justify-center hover:bg-accent hover:text-accent-foreground transition-colors"
                title="GitHub"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                href="https://www.linkedin.com/in/sen-raj-dev"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-lg bg-secondary flex items-center justify-center hover:bg-accent hover:text-accent-foreground transition-colors"
                title="LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-24 pt-8 border-t border-border">
          <div className="flex justify-end text-sm text-muted-foreground">
            <div className="font-mono">© 2026 Senraj. All rights reserved.</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
