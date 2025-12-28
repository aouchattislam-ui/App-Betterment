import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { useLocation } from "wouter";
import { useLanguage } from "@/lib/languageContext";
import { useTheme } from "@/lib/themeContext";
import { translations } from "@/lib/i18n";
import { Star } from "lucide-react";

interface ProductCardProps {
  id: string;
  title: string;
  image: string;
  className?: string;
  delay?: number;
  viewText?: string;
}

export function ProductCard({ id, title, image, className, delay = 0, viewText = "مشاهدة المزيد" }: ProductCardProps) {
  const { theme } = useTheme();
  const [, navigate] = useLocation();
  const isDark = theme === 'black';

  const handleClick = () => {
    navigate(`/product/${id}`);
  };

  return (
    <motion.button
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay }}
      whileHover={{ y: -12 }}
      onClick={handleClick}
      className={cn(
        "group relative overflow-hidden rounded-3xl aspect-[4/5] cursor-pointer card-hover w-full",
        className
      )}
    >
      <div className="absolute inset-0 bg-gray-200 float-animation">
        <img
          src={image}
          alt={title}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
      </div>
      
      <div className={`absolute inset-0 transition-opacity duration-300 group-hover:opacity-90 ${
        isDark 
          ? 'bg-gradient-to-t from-black/98 via-black/60 to-transparent opacity-80' 
          : 'bg-gradient-to-t from-black/95 via-black/40 to-transparent opacity-70'
      }`} />
      
      <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-300 transform scale-0 group-hover:scale-100">
        <motion.div
          animate={{ rotate: [0, 20, -20, 0] }}
          transition={{ duration: 0.5 }}
        >
          <Star className="w-7 h-7 text-primary fill-primary drop-shadow-lg" />
        </motion.div>
      </div>
      
      <div className="absolute bottom-0 left-0 right-0 p-8">
        <h3 className="text-2xl md:text-3xl font-black text-white mb-3 font-heading">{title}</h3>
        <span className="inline-flex items-center text-sm font-black text-primary opacity-0 transition-all duration-300 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0">
          {viewText}
          <span className="ml-3 text-lg">←</span>
        </span>
      </div>
      
      {/* Border accent with glow */}
      <div className={`absolute inset-0 rounded-3xl border-2 border-primary/0 group-hover:border-primary/50 group-hover:shadow-glow transition-all duration-300`} />
    </motion.button>
  );
}

export function Collections() {
  const { language } = useLanguage();
  const { theme } = useTheme();
  const t = translations[language];
  const isDark = theme === 'black';

  const collections = [
    {
      id: "1",
      title: "Our Collection",
      image: "https://static.wixstatic.com/media/998729_c123936fa66c4c5fad5e41b1434ff6ad~mv2.jpg/v1/fill/w_600,h_800,al_c,q_85/collection1.jpg",
    },
    {
      id: "2",
      title: "Rangements et Supports",
      image: "https://static.wixstatic.com/media/998729_d0610f5e20014964b2b115eb3d9e8933~mv2.jpg/v1/fill/w_600,h_800,al_c,q_85/collection2.jpg",
    },
    {
      id: "3",
      title: "Support Multi-Fonction",
      image: "https://static.wixstatic.com/media/998729_23592d10ea1d406f8b7bc3d18c936302~mv2.png/v1/fill/w_600,h_800,al_c,q_85/collection3.png",
    },
    {
      id: "4",
      title: "Applique Murale",
      image: "https://static.wixstatic.com/media/998729_7897f43b45cc4af2b1f8717a820199c9~mv2.jpg/v1/fill/w_600,h_800,al_c,q_85/collection4.jpg",
    },
    {
      id: "5",
      title: "Plafonnie",
      image: "https://static.wixstatic.com/media/998729_1cbe8fdb226b4464aa6360b1460b5058~mv2.png/v1/fill/w_600,h_800,al_c,q_85/collection5.png",
    },
    {
      id: "6",
      title: "Impression a La Demand",
      image: "https://static.wixstatic.com/media/998729_822afdce7a40488c91faa0ce292e3767~mv2.png/v1/fill/w_600,h_800,al_c,q_85/collection6.png",
    }
  ];

  return (
    <section 
      id="collections" 
      className={`py-40 ${
        isDark 
          ? 'bg-gradient-to-b from-black via-gray-900 to-black' 
          : 'bg-gradient-to-b from-white via-gray-50 to-white'
      }`}
      dir={language === 'ar' ? 'rtl' : 'ltr'}
    >
      <div className="container mx-auto px-6">
        <div className="text-center mb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className={`text-primary font-black tracking-wider text-sm uppercase mb-6 block flex items-center justify-center gap-2`}>
              <span className="w-2 h-2 bg-primary rounded-full" />
              {t.collections.discover}
              <span className="w-2 h-2 bg-primary rounded-full" />
            </span>
            <h2 className={`text-4xl md:text-6xl lg:text-7xl font-black ${isDark ? 'text-white' : 'text-gray-900'}`}>
              {t.collections.title}
            </h2>
          </motion.div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {collections.map((col, idx) => (
            <ProductCard 
              key={idx}
              id={col.id}
              title={col.title} 
              image={col.image} 
              delay={idx * 0.1}
              viewText={t.collections.view}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
