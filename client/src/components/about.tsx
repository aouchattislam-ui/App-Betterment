import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

export function About() {
  return (
    <section id="about" className="py-24 overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:w-1/2 relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img 
                src="https://static.wixstatic.com/media/998729_db349099ee7e44f28cf001b11a58cc8f~mv2.jpg/v1/fill/w_800,h_800,al_c,q_85/about-img.jpg" 
                alt="About Ao Groupe"
                className="w-full h-auto object-cover"
              />
              <div className="absolute inset-0 bg-secondary/10 mix-blend-multiply" />
            </div>
            {/* Decorative elements */}
            <div className="absolute -bottom-8 -right-8 w-64 h-64 bg-gray-100 rounded-full -z-10" />
            <div className="absolute -top-8 -left-8 w-32 h-32 border-2 border-secondary rounded-full -z-10" />
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:w-1/2 text-right"
          >
            <span className="text-secondary font-bold tracking-wider text-sm uppercase mb-4 block">حول آو جروب</span>
            <h2 className="text-4xl md:text-5xl font-bold text-primary mb-8 leading-tight">
              خيارك الأمثل <br/> <span className="text-gray-400">لبيئة معيشية أفضل</span>
            </h2>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              مرحبًا بك في Ao Group، شريكك الموثوق به للحلول المنزلية المبتكرة. كشركة مقرها في الجزائر، نحن نفخر بتقديم منتجات عالية الجودة مصممة لتعزيز تجربتك اليومية. نحن نجمع بين التصميم العصري والوظائف العملية لنخلق لك مساحة تعشق العيش فيها.
            </p>

            <div className="space-y-4 mb-10">
              {[
                "منتجات عالية الجودة ومبتكرة",
                "تصاميم عصرية تناسب كل الأذواق",
                "خدمة عملاء متميزة وموثوقة",
                "شحن سريع لجميع ولايات الجزائر"
              ].map((item, idx) => (
                <div key={idx} className="flex items-center gap-4 justify-end">
                  <span className="text-gray-700 font-medium">{item}</span>
                  <div className="w-10 h-10 rounded-full bg-green-50 flex items-center justify-center text-green-600">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
