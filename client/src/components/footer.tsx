import { useLanguage } from "@/lib/languageContext";
import { translations } from "@/lib/i18n";

export function Footer() {
  const { language } = useLanguage();
  const t = translations[language];

  const quickLinks = [
    { name: t.nav.home, href: "#hero" },
    { name: t.nav.about, href: "#about" },
    { name: t.nav.collections, href: "#collections" },
    { name: t.nav.vision, href: "#vision" },
  ];

  return (
    <footer 
      className="bg-gray-900 text-white py-20 relative overflow-hidden"
      dir={language === 'ar' ? 'rtl' : 'ltr'}
    >
      {/* Background accent */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full -z-10 blur-3xl" />
      
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-2">
            <h2 className="text-4xl font-black tracking-tighter mb-6">
              <span className="text-primary">AO</span> GROUPE
            </h2>
            <p className="text-gray-300 max-w-sm text-lg leading-relaxed font-medium">
              {t.footer.description}
            </p>
          </div>
          
          <div>
            <h3 className="text-lg font-black mb-8 text-primary uppercase tracking-wider">{t.footer.quickLinks}</h3>
            <ul className="space-y-4">
              {quickLinks.map((item) => (
                <li key={item.name}>
                  <a href={item.href} className="text-gray-400 hover:text-primary transition-all duration-300 flex items-center gap-2 group font-medium">
                    <span className="group-hover:-translate-x-1 transition-transform">{item.name}</span>
                    <span className="opacity-0 group-hover:opacity-100 transition-opacity">→</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-black mb-8 text-primary uppercase tracking-wider">{t.footer.contact}</h3>
            <ul className="space-y-4 text-gray-400 font-medium">
              <li>Alger, Algérie</li>
              <li>
                <a href="mailto:contact@aogroupe.com" className="hover:text-primary transition-colors">
                  contact@aogroupe.com
                </a>
              </li>
              <li>
                <a href="tel:+213123456789" className="hover:text-primary transition-colors">
                  +213 123 456 789
                </a>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-white/10 pt-10 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500 font-medium">
          <p>{t.footer.copyright}</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-primary transition-colors">{t.footer.privacy}</a>
            <a href="#" className="hover:text-primary transition-colors">{t.footer.terms}</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
