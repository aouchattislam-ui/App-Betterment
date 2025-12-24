import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { Collections } from "@/components/collections";
import { About } from "@/components/about";
import { Footer } from "@/components/footer";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <div className="min-h-screen bg-background font-sans text-right" dir="rtl">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Collections />
        
        {/* Vision Section */}
        <section id="vision" className="py-32 bg-primary text-white relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5" />
          <div className="container mx-auto px-6 relative z-10 text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl md:text-6xl font-bold mb-8">رؤيتنـا</h2>
              <p className="text-xl md:text-2xl text-gray-300 max-w-4xl mx-auto leading-relaxed font-light">
                "نحن نتصور منزلًا مريحًا لكل عائلة جزائرية. مهمتنا هي توفير حلول متطورة لمختلف التطبيقات المنزلية، مما يساعد على تحسين مساحات المعيشة الخاصة بك."
              </p>
            </motion.div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
