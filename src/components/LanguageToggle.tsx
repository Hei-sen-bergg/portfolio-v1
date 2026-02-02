import { useTranslation } from 'react-i18next';

const LanguageToggle = () => {
  const { i18n } = useTranslation();

  const toggleLanguage = (lang: string) => {
    i18n.changeLanguage(lang);
  };

  return (
    <div className="flex items-center gap-2">
      <button
        onClick={() => toggleLanguage('de')}
        className={`px-2 py-1 rounded text-xs font-semibold transition-colors ${
          i18n.language === 'de'
            ? 'bg-foreground text-background'
            : 'text-muted-foreground hover:text-foreground'
        }`}
      >
        DE
      </button>
      <span className="text-muted-foreground">/</span>
       <button
        onClick={() => toggleLanguage('en')}
        className={`px-2 py-1 rounded text-xs font-semibold transition-colors ${
          i18n.language === 'en'
            ? 'bg-foreground text-background'
            : 'text-muted-foreground hover:text-foreground'
        }`}
      >
        EN
      </button>
     
    </div>
  );
};

export default LanguageToggle;
