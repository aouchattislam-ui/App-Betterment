import { useLanguage } from "@/lib/languageContext";
import { useTheme } from "@/lib/themeContext";
import { translations } from "@/lib/i18n";
import { Zap } from "lucide-react";

export function Footer() {
  const { language } = useLanguage();
  const { theme } = useTheme();
  const t = translations[language];
  const isDark = theme === 'black';

  const quickLinks = [
    { name: t.nav.home, href: "#hero" },
    { name: t.nav.about, href: "#about" },
    { name: t.nav.collections, href: "#collections" },
    { name: t.nav.vision, href: "#vision" },
  ];

  return (
    <footer 
      className={`text-white py-24 relative overflow-hidden ${
        isDark 
          ? 'bg-gradient-to-b from-gray-950 to-black' 
          : 'bg-gradient-to-b from-gray-900 to-black'
      }`}
      dir={language === 'ar' ? 'rtl' : 'ltr'}
    >
      {/* Background effects */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full -z-10 blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/5 rounded-full -z-10 blur-3xl" />
      
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-20">
          <div className="col-span-1 md:col-span-2">
            <div className="text-4xl font-black tracking-tighter mb-6 flex items-center gap-2">
              <Zap className="w-8 h-8 text-primary" />
              <span className="flex items-center gap-1">
                <span>AO</span>
                <span className="text-primary">GROUPE</span>
              </span>
            </div>
            <p className="text-gray-400 max-w-sm text-lg leading-relaxed font-black">
              {t.footer.description}
            </p>
          </div>
          
          <div>
            <h3 className="text-lg font-black mb-8 text-primary uppercase tracking-wider flex items-center gap-2">
              <span className="w-1 h-1 bg-primary rounded-full" />
              {t.footer.quickLinks}
            </h3>
            <ul className="space-y-4">
              {quickLinks.map((item) => (
                <li key={item.name}>
                  <a href={item.href} className="text-gray-400 hover:text-white transition-all duration-300 flex items-center gap-2 group font-black">
                    <span className="opacity-0 group-hover:opacity-100 transition-opacity">→</span>
                    <span className="group-hover:-translate-x-1 transition-transform">{item.name}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-black mb-8 text-primary uppercase tracking-wider flex items-center gap-2">
              <span className="w-1 h-1 bg-primary rounded-full" />
              {t.footer.contact}
            </h3>
            <ul className="space-y-4 text-gray-400 font-black">
              <li>Alger, Algérie</li>
              <li>
                <a href="mailto:contact@aogroupe.com" className="hover:text-white transition-colors">
                  contact@aogroupe.com
                </a>
              </li>
              <li>
                <a href="tel:+213123456789" className="hover:text-white transition-colors">
                  +213 123 456 789
                </a>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-white/10 pt-12 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500 font-black">
          <p>{t.footer.copyright}</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white transition-colors">{t.footer.privacy}</a>
            <a href="#" className="hover:text-white transition-colors">{t.footer.terms}</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
