import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { useLanguage } from "@/lib/languageContext";
import { useTheme } from "@/lib/themeContext";
import { translations } from "@/lib/i18n";

export function About() {
  const { language } = useLanguage();
  const { theme } = useTheme();
  const t = translations[language];
  const isDark = theme === 'black';

  return (
    <section 
      id="about" 
      className={`py-40 overflow-hidden ${
        isDark 
          ? 'bg-gradient-to-b from-black via-gray-900 to-black' 
          : 'bg-gradient-to-b from-white via-white to-gray-50'
      }`}
      dir={language === 'ar' ? 'rtl' : 'ltr'}
    >
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-20">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:w-1/2 relative"
          >
            <div className={`relative rounded-3xl overflow-hidden border-4 border-primary float-animation-slow ${
              isDark ? 'shadow-glow' : 'shadow-premium-lg'
            }`}>
              <img 
                src="https://static.wixstatic.com/media/998729_db349099ee7e44f28cf001b11a58cc8f~mv2.jpg/v1/fill/w_800,h_800,al_c,q_85/about-img.jpg" 
                alt="About Ao Groupe"
                className="w-full h-auto object-cover"
              />
              <div className={`absolute inset-0 ${isDark ? 'bg-primary/10' : 'bg-primary/5'} mix-blend-multiply`} />
            </div>
            {/* Decorative elements */}
            <motion.div 
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 4, repeat: Infinity }}
              className={`absolute -bottom-8 -right-8 w-64 h-64 rounded-full -z-10 blur-3xl ${
                isDark ? 'bg-gradient-to-br from-primary/30 to-primary/10' : 'bg-gradient-to-br from-primary/20 to-primary/10'
              }`}
            />
            <div className={`absolute -top-8 -left-8 w-32 h-32 border-4 border-primary rounded-full -z-10 ${
              isDark ? 'opacity-30' : 'opacity-100'
            }`} />
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:w-1/2"
          >
            <span className="text-primary font-black tracking-wider text-sm uppercase mb-4 block flex items-center gap-2">
              <span className="w-1 h-1 bg-primary rounded-full" />
              {t.about.title}
            </span>
            <h2 className={`text-4xl md:text-5xl lg:text-6xl font-black mb-8 leading-tight ${
              isDark ? 'text-white' : 'text-gray-900'
            }`}>
              {t.about.subtitle} <br/> <span className="gradient-text">{t.about.highlight}</span>
            </h2>
            <p className={`text-lg mb-12 leading-relaxed font-black ${
              isDark ? 'text-gray-300' : 'text-gray-800'
            }`}>
              {t.about.description}
            </p>

            <div className="space-y-5">
              {t.about.features.map((item, idx) => (
                <motion.div 
                  key={idx} 
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="flex items-center gap-4"
                >
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center text-primary flex-shrink-0 ${
                    isDark 
                      ? 'bg-primary/20 shadow-glow' 
                      : 'bg-gradient-to-br from-primary/10 to-primary/5 shadow-premium'
                  }`}>
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <span className={`font-black text-lg ${isDark ? 'text-gray-200' : 'text-gray-900'}`}>{item}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
