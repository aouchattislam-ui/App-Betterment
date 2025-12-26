import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Sparkles } from "lucide-react";
import { useLanguage } from "@/lib/languageContext";
import { translations } from "@/lib/i18n";

export function Hero() {
  const { language } = useLanguage();
  const t = translations[language];

  return (
    <section 
      id="hero" 
      className="relative min-h-screen w-full overflow-hidden bg-gradient-to-br from-white via-blue-50/20 to-white pt-20"
      dir={language === 'ar' ? 'rtl' : 'ltr'}
    >
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 right-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-accent/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
      </div>

      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-105"
        style={{
          backgroundImage: "url('https://static.wixstatic.com/media/998729_db349099ee7e44f28cf001b11a58cc8f~mv2.jpg/v1/fill/w_1600,h_900,al_c,q_90,enc_avif,quality_auto/Hero.jpg')",
        }}
      >
        <div className="absolute inset-0 bg-white/45 backdrop-blur-sm" />
      </div>

      <div className="relative z-10 container mx-auto px-6 h-screen flex flex-col justify-center items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex items-center gap-2"
        >
          <span className="inline-block px-4 py-2 rounded-full border-2 border-primary bg-white/90 text-xs font-black tracking-widest text-primary shadow-premium flex items-center gap-2">
            <Sparkles className="w-4 h-4" />
            {t.hero.tagline}
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-5xl md:text-7xl lg:text-8xl font-black mt-12 mb-6 tracking-tighter leading-tight text-gray-900"
        >
          {t.hero.title}
          <br />
          <span className="gradient-text text-5xl md:text-7xl lg:text-8xl">{t.hero.subtitle}</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-lg md:text-xl text-gray-700 max-w-2xl mb-12 font-medium leading-relaxed"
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
            className="bg-primary text-white hover:bg-opacity-90 rounded-full px-8 py-6 text-lg font-black shadow-premium-lg hover:shadow-premium-lg transition-all transform hover:scale-105"
          >
            {t.hero.browse}
            <ArrowLeft className="mr-2 h-5 w-5" />
          </Button>
          <Button 
            size="lg" 
            variant="outline" 
            className="bg-white/95 hover:bg-white text-primary border-2 border-primary rounded-full px-8 py-6 text-lg font-black shadow-premium hover:shadow-premium-lg transition-all transform hover:scale-105"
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
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-primary z-20"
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
