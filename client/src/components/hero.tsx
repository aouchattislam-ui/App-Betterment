import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Sparkles } from "lucide-react";
import { useLanguage } from "@/lib/languageContext";
import { useTheme } from "@/lib/themeContext";
import { translations } from "@/lib/i18n";

export function Hero() {
  const { language } = useLanguage();
  const { theme } = useTheme();
  const t = translations[language];
  const isDark = theme === 'black';

  return (
    <section 
      id="hero" 
      className={`relative min-h-screen w-full overflow-hidden pt-20 ${
        isDark 
          ? 'bg-gradient-to-br from-black via-gray-900 to-black' 
          : 'bg-gradient-to-br from-white via-blue-50/20 to-white'
      }`}
      dir={language === 'ar' ? 'rtl' : 'ltr'}
    >
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className={`absolute top-20 right-10 w-96 h-96 rounded-full blur-3xl animate-pulse ${
          isDark ? 'bg-primary/10' : 'bg-primary/5'
        }`} />
        <div className={`absolute bottom-20 left-10 w-96 h-96 rounded-full blur-3xl animate-pulse ${
          isDark ? 'bg-primary/10' : 'bg-primary/5'
        }`} style={{ animationDelay: '1s' }} />
        
        {/* Grid background for dark theme */}
        {isDark && (
          <div className="absolute inset-0 opacity-5">
            <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(255,255,255,.1)_1px,transparent_1px),linear-gradient(rgba(255,255,255,.1)_1px,transparent_1px)] bg-[size:40px_40px]" />
          </div>
        )}
      </div>

      <div className="relative z-10 container mx-auto px-6 h-screen flex flex-col justify-center items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className={`flex items-center gap-2 px-4 py-2 rounded-full border-2 border-primary ${
            isDark 
              ? 'bg-black/40 backdrop-blur-md' 
              : 'bg-white/90'
          } text-xs font-black tracking-widest shadow-lg`}
        >
          <Sparkles className="w-4 h-4 text-primary" />
          <span className="text-primary">{t.hero.tagline}</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className={`text-5xl md:text-7xl lg:text-8xl font-black mt-12 mb-6 tracking-tighter leading-tight ${
            isDark ? 'text-white' : 'text-gray-900'
          }`}
        >
          {t.hero.title}
          <br />
          <span className="gradient-text text-5xl md:text-7xl lg:text-8xl">{t.hero.subtitle}</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className={`text-lg md:text-xl max-w-2xl mb-12 font-black leading-relaxed ${
            isDark ? 'text-gray-400' : 'text-gray-800'
          }`}
        >
          {t.hero.description}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="flex flex-col sm:flex-row gap-4 z-20"
        >
          <Button 
            size="lg" 
            className="bg-primary text-white hover:bg-primary/90 rounded-full px-10 py-6 text-lg font-black shadow-2xl hover:shadow-2xl transition-all transform hover:scale-105"
          >
            {t.hero.browse}
            <ArrowLeft className="ml-2 h-5 w-5" />
          </Button>
          <Button 
            size="lg" 
            className={`rounded-full px-10 py-6 text-lg font-black border-2 transition-all transform hover:scale-105 ${
              isDark
                ? 'bg-white/10 hover:bg-white/20 text-white border-white/30'
                : 'bg-white hover:bg-gray-100 text-primary border-primary'
            }`}
          >
            {t.hero.learn}
          </Button>
        </motion.div>
      </div>
      
      {/* Scroll indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className={`absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-20 ${
          isDark ? 'text-primary' : 'text-primary'
        }`}
      >
        <span className="text-xs tracking-widest uppercase font-black">{t.hero.scroll}</span>
        <motion.div 
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-[1px] h-12 bg-gradient-to-b from-primary via-primary to-transparent"
        />
      </motion.div>
    </section>
  );
}
