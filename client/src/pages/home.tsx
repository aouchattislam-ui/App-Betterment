import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { VideoSection } from "@/components/video-section";
import { Collections } from "@/components/collections";
import { About } from "@/components/about";
import { Footer } from "@/components/footer";
import { motion } from "framer-motion";
import { useLanguage } from "@/lib/languageContext";
import { translations } from "@/lib/i18n";
import { useThemeColors } from "@/lib/useThemeColors";
import { Zap } from "lucide-react";

export default function Home() {
  const { language } = useLanguage();
  const t = translations[language];
  useThemeColors();

  return (
    <div 
      className="min-h-screen bg-background font-sans" 
      dir={language === 'ar' ? 'rtl' : 'ltr'}
    >
      <Navbar />
      <main>
        <Hero />
        <VideoSection />
        <About />
        <Collections />
        
        {/* Vision Section */}
        <section 
          id="vision" 
          className="py-40 bg-gradient-to-r from-primary via-accent to-primary text-white relative overflow-hidden"
          dir={language === 'ar' ? 'rtl' : 'ltr'}
        >
          {/* Background pattern */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,white_1px,transparent_1px)] bg-[length:40px_40px]" />
          </div>
          
          <div className="container mx-auto px-6 relative z-10 text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="flex items-center justify-center gap-3 mb-8">
                <Zap className="w-8 h-8" />
                <h2 className="text-5xl md:text-7xl font-black tracking-tight">{t.vision.title}</h2>
                <Zap className="w-8 h-8" />
              </div>
              <p className="text-xl md:text-2xl text-white/90 max-w-4xl mx-auto leading-relaxed font-semibold italic">
                "{t.vision.text}"
              </p>
            </motion.div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
