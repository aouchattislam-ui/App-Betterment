import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

export function About() {
  return (
    <section id="about" className="py-32 overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:w-1/2 relative"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl float-animation-slow border-4 border-primary">
              <img 
                src="https://static.wixstatic.com/media/998729_db349099ee7e44f28cf001b11a58cc8f~mv2.jpg/v1/fill/w_800,h_800,al_c,q_85/about-img.jpg" 
                alt="About Ao Groupe"
                className="w-full h-auto object-cover"
              />
              <div className="absolute inset-0 bg-primary/5 mix-blend-multiply" />
            </div>
            {/* Decorative elements */}
            <div className="absolute -bottom-8 -right-8 w-64 h-64 bg-red-100 rounded-full -z-10 opacity-60" />
            <div className="absolute -top-8 -left-8 w-32 h-32 border-4 border-primary rounded-full -z-10" />
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:w-1/2 text-right"
          >
            <span className="text-primary font-black tracking-wider text-sm uppercase mb-4 block">حول آو جروب</span>
            <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-8 leading-tight">
              خيارك الأمثل <br/> <span className="text-primary">لبيئة معيشية أفضل</span>
            </h2>
            <p className="text-lg text-gray-600 mb-10 leading-relaxed font-medium">
              مرحبًا بك في Ao Group، شريكك الموثوق به للحلول المنزلية المبتكرة. كشركة مقرها في الجزائر، نحن نفخر بتقديم منتجات عالية الجودة مصممة لتعزيز تجربتك اليومية. نحن نجمع بين التصميم العصري والوظائف العملية لنخلق لك مساحة تعشق العيش فيها.
            </p>

            <div className="space-y-5 mb-12">
              {[
                "منتجات عالية الجودة ومبتكرة",
                "تصاميم عصرية تناسب كل الأذواق",
                "خدمة عملاء متميزة وموثوقة",
                "شحن سريع لجميع ولايات الجزائر"
              ].map((item, idx) => (
                <motion.div 
                  key={idx} 
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="flex items-center gap-4 justify-end"
                >
                  <span className="text-gray-700 font-bold text-lg">{item}</span>
                  <div className="w-12 h-12 rounded-full bg-red-50 flex items-center justify-center text-primary flex-shrink-0 shadow-lg">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
