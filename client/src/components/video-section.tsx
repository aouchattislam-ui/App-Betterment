import { motion } from "framer-motion";
import videoFile from '@assets/generated_videos/premium_home_solutions_product_showcase_video.mp4';

export function VideoSection() {
  return (
    <section className="py-20 bg-white relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-primary/5 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-accent/5 rounded-full blur-3xl -z-10" />

      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-primary font-black tracking-wider text-sm uppercase mb-6 block flex items-center justify-center gap-2">
            <span className="w-2 h-2 bg-primary rounded-full" />
            اكتشف قصتنا
            <span className="w-2 h-2 bg-primary rounded-full" />
          </span>
          <h2 className="text-4xl md:text-6xl font-black text-gray-900 mb-6">
            رحلتنا نحو <span className="gradient-text">الابتكار والتميز</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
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
          <div className="relative rounded-3xl overflow-hidden shadow-premium-lg border-4 border-primary/20 bg-black">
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
            
            {/* Gradient Overlay on Edges */}
            <div className="absolute inset-0 rounded-3xl pointer-events-none border-4 border-primary/20" />
          </div>

          {/* Floating Elements Around Video */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
            className="absolute -top-8 -left-8 w-24 h-24 bg-gradient-to-br from-primary to-accent rounded-2xl opacity-20 blur-xl -z-10"
          />
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 5, repeat: Infinity, delay: 1 }}
            className="absolute -bottom-8 -right-8 w-32 h-32 bg-gradient-to-br from-accent to-primary rounded-2xl opacity-20 blur-xl -z-10"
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
              className="bg-gradient-to-br from-white to-gray-50 p-8 rounded-2xl shadow-premium border border-gray-200 text-center"
            >
              <div className="text-5xl mb-4">{feature.icon}</div>
              <h3 className="text-xl font-black text-gray-900 mb-3">{feature.title}</h3>
              <p className="text-gray-600 font-medium">{feature.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
