import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface ProductCardProps {
  title: string;
  image: string;
  className?: string;
  delay?: number;
}

export function ProductCard({ title, image, className, delay = 0 }: ProductCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay }}
      className={cn("group relative overflow-hidden rounded-2xl aspect-[4/5] cursor-pointer", className)}
    >
      <div className="absolute inset-0 bg-gray-200">
        <img
          src={image}
          alt={title}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
      </div>
      
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-70" />
      
      <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-2 transition-transform duration-300 group-hover:translate-y-0">
        <h3 className="text-xl md:text-2xl font-bold text-white mb-2 font-heading">{title}</h3>
        <span className="inline-flex items-center text-sm font-medium text-secondary opacity-0 transition-opacity duration-300 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 delay-75">
          مشاهدة المزيد <span className="mr-2">←</span>
        </span>
      </div>
    </motion.div>
  );
}

export function Collections() {
  const collections = [
    {
      title: "Our Collection",
      image: "https://static.wixstatic.com/media/998729_c123936fa66c4c5fad5e41b1434ff6ad~mv2.jpg/v1/fill/w_600,h_800,al_c,q_85/collection1.jpg",
    },
    {
      title: "Rangements et Supports",
      image: "https://static.wixstatic.com/media/998729_d0610f5e20014964b2b115eb3d9e8933~mv2.jpg/v1/fill/w_600,h_800,al_c,q_85/collection2.jpg",
    },
    {
      title: "Support Multi-Fonction",
      image: "https://static.wixstatic.com/media/998729_23592d10ea1d406f8b7bc3d18c936302~mv2.png/v1/fill/w_600,h_800,al_c,q_85/collection3.png",
    },
    {
      title: "Applique Murale",
      image: "https://static.wixstatic.com/media/998729_7897f43b45cc4af2b1f8717a820199c9~mv2.jpg/v1/fill/w_600,h_800,al_c,q_85/collection4.jpg",
    },
    {
      title: "Plafonnie",
      image: "https://static.wixstatic.com/media/998729_1cbe8fdb226b4464aa6360b1460b5058~mv2.png/v1/fill/w_600,h_800,al_c,q_85/collection5.png",
    },
    {
      title: "Impression a La Demand",
      image: "https://static.wixstatic.com/media/998729_822afdce7a40488c91faa0ce292e3767~mv2.png/v1/fill/w_600,h_800,al_c,q_85/collection6.png",
    }
  ];

  return (
    <section id="collections" className="py-24 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-secondary font-medium tracking-wider text-sm uppercase mb-4 block">اكتشف منتجاتنا</span>
          <h2 className="text-4xl md:text-5xl font-bold text-primary">مجموعاتنا المتميزة</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {collections.map((col, idx) => (
            <ProductCard 
              key={idx} 
              title={col.title} 
              image={col.image} 
              delay={idx * 0.1}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
