import { motion } from "framer-motion";
import { useTheme } from "@/lib/themeContext";
import { useLanguage } from "@/lib/languageContext";
import videoFile from '@assets/generated_videos/premium_home_solutions_product_showcase_video.mp4';

export function VideoSection() {
  const { theme } = useTheme();
  const { language } = useLanguage();
  const isDark = theme === 'black';

  return (
    <section className={`py-20 relative overflow-hidden ${
      isDark 
        ? 'bg-gradient-to-b from-black via-gray-900 to-black' 
        : 'bg-white'
    }`}>
      {/* Background elements */}
      <div className={`absolute top-0 right-0 w-80 h-80 rounded-full blur-3xl -z-10 ${
        isDark ? 'bg-primary/10' : 'bg-primary/5'
      }`} />
      <div className={`absolute bottom-0 left-0 w-80 h-80 rounded-full blur-3xl -z-10 ${
        isDark ? 'bg-primary/10' : 'bg-primary/5'
      }`} />

      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className={`text-primary font-black tracking-wider text-sm uppercase mb-6 block flex items-center justify-center gap-2`}>
            <span className="w-2 h-2 bg-primary rounded-full" />
            اكتشف قصتنا
            <span className="w-2 h-2 bg-primary rounded-full" />
          </span>
          <h2 className={`text-4xl md:text-6xl font-black mb-6 ${isDark ? 'text-white' : 'text-gray-900'}`}>
            رحلتنا نحو <span className="gradient-text">الابتكار والتميز</span>
          </h2>
          <p className={`text-lg max-w-2xl mx-auto font-black ${isDark ? 'text-gray-300' : 'text-gray-800'}`}>
            اشهد على جودة منتجاتنا واحترافيتنا من خلال هذا الفيديو الإبداعي
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative"
        >
          {/* Video Container */}
          <div className={`relative rounded-3xl overflow-hidden border-4 border-primary/40 ${
            isDark ? 'shadow-glow' : 'shadow-premium-lg'
          }`}>
            <div className="bg-black">
              <video
                src={videoFile}
                controls
                autoPlay
                loop
                muted
                className="w-full h-auto object-cover"
                style={{
                  aspectRatio: '16/9',
                }}
              />
            </div>
          </div>

          {/* Floating Elements Around Video */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
            className={`absolute -top-8 -left-8 w-24 h-24 rounded-2xl opacity-30 blur-xl -z-10 ${
              isDark 
                ? 'bg-gradient-to-br from-primary/40 to-primary/20' 
                : 'bg-gradient-to-br from-primary/20 to-primary/10'
            }`}
          />
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 5, repeat: Infinity, delay: 1 }}
            className={`absolute -bottom-8 -right-8 w-32 h-32 rounded-2xl opacity-30 blur-xl -z-10 ${
              isDark 
                ? 'bg-gradient-to-br from-primary/40 to-primary/20' 
                : 'bg-gradient-to-br from-primary/20 to-primary/10'
            }`}
          />
        </motion.div>

        {/* Feature Pills Below Video */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-20"
        >
          {[
            { icon: "✨", title: "جودة عالية", desc: "منتجات احترافية مصنعة بأفضل المعايير" },
            { icon: "🎯", title: "تصميم عصري", desc: "تصاميم حديثة تناسب جميع الأذواق" },
            { icon: "⚡", title: "أداء ممتاز", desc: "حلول فعالة وموثوقة تدوم طويلاً" },
          ].map((feature, idx) => (
            <motion.div
              key={idx}
              whileHover={{ y: -5 }}
              className={`p-8 rounded-2xl border transition-all duration-300 text-center ${
                isDark
                  ? 'bg-gray-900/50 border-primary/20 hover:border-primary/50 hover:shadow-glow'
                  : 'bg-gradient-to-br from-white to-gray-50 border-gray-200 shadow-premium hover:shadow-premium-lg'
              }`}
            >
              <div className="text-5xl mb-4">{feature.icon}</div>
              <h3 className={`text-xl font-black mb-3 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                {feature.title}
              </h3>
              <p className={`font-black ${isDark ? 'text-gray-300' : 'text-gray-800'}`}>
                {feature.desc}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
