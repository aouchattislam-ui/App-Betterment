import { motion } from "framer-motion";
import { useState } from "react";
import { useRoute } from "wouter";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, ShoppingCart, Heart, Share2 } from "lucide-react";
import { useLanguage } from "@/lib/languageContext";
import { useTheme } from "@/lib/themeContext";

const PRODUCTS = [
  {
    id: "1",
    title: "Our Collection",
    price: "45.99",
    category: "Lighting & Storage",
    images: [
      "https://static.wixstatic.com/media/998729_c123936fa66c4c5fad5e41b1434ff6ad~mv2.jpg/v1/fill/w_800,h_800,al_c,q_85/collection1.jpg",
      "https://static.wixstatic.com/media/998729_d0610f5e20014964b2b115eb3d9e8933~mv2.jpg/v1/fill/w_800,h_800,al_c,q_85/collection2.jpg",
    ],
    description: "منتج احترافي عالي الجودة مصمم خصيصاً لتلبية احتياجاتك. يجمع بين الجمال والوظيفية في تصميم عصري.",
    features: [
      "صنع من مواد عالية الجودة",
      "تصميم حديث واحترافي",
      "مناسب لجميع الأذواق",
      "متوفر بألوان متعددة",
      "ضمان لمدة سنة كاملة"
    ]
  },
  {
    id: "2",
    title: "Rangements et Supports",
    price: "55.99",
    category: "Organization Systems",
    images: [
      "https://static.wixstatic.com/media/998729_d0610f5e20014964b2b115eb3d9e8933~mv2.jpg/v1/fill/w_800,h_800,al_c,q_85/collection2.jpg",
      "https://static.wixstatic.com/media/998729_c123936fa66c4c5fad5e41b1434ff6ad~mv2.jpg/v1/fill/w_800,h_800,al_c,q_85/collection1.jpg",
    ],
    description: "نظام تخزين وتنظيم متقدم يساعدك على تنظيم مساحتك بشكل احترافي وجميل.",
    features: [
      "حل تخزين عملي",
      "توفير المساحة",
      "سهل التثبيت",
      "مواد متينة",
      "تصميم أنيق"
    ]
  },
  {
    id: "3",
    title: "Support Multi-Fonction",
    price: "35.99",
    category: "Multi-Purpose Stands",
    images: [
      "https://static.wixstatic.com/media/998729_23592d10ea1d406f8b7bc3d18c936302~mv2.png/v1/fill/w_800,h_800,al_c,q_85/collection3.png",
      "https://static.wixstatic.com/media/998729_7897f43b45cc4af2b1f8717a820199c9~mv2.jpg/v1/fill/w_800,h_800,al_c,q_85/collection4.jpg",
    ],
    description: "حامل متعدد الاستخدام يناسب جميع احتياجاتك اليومية بمرونة وقوة.",
    features: [
      "استخدامات متعددة",
      "قابل للطي",
      "خفيف الوزن",
      "مناسب للسفر",
      "تصميم ذكي"
    ]
  },
  {
    id: "4",
    title: "Applique Murale",
    price: "65.99",
    category: "Wall Lights",
    images: [
      "https://static.wixstatic.com/media/998729_7897f43b45cc4af2b1f8717a820199c9~mv2.jpg/v1/fill/w_800,h_800,al_c,q_85/collection4.jpg",
      "https://static.wixstatic.com/media/998729_1cbe8fdb226b4464aa6360b1460b5058~mv2.png/v1/fill/w_800,h_800,al_c,q_85/collection5.png",
    ],
    description: "إضاءة حائط حديثة تضيف لمسة من الأناقة والدفء إلى منزلك.",
    features: [
      "إضاءة LED فعالة",
      "توفير الكهرباء",
      "تصميم عصري",
      "سهل التثبيت",
      "عمر طويل"
    ]
  },
  {
    id: "5",
    title: "Plafonnie",
    price: "75.99",
    category: "Ceiling Lights",
    images: [
      "https://static.wixstatic.com/media/998729_1cbe8fdb226b4464aa6360b1460b5058~mv2.png/v1/fill/w_800,h_800,al_c,q_85/collection5.png",
      "https://static.wixstatic.com/media/998729_822afdce7a40488c91faa0ce292e3767~mv2.png/v1/fill/w_800,h_800,al_c,q_85/collection6.png",
    ],
    description: "إضاءة سقف أنيقة توفر إضاءة متساوية وجميلة لكل المساحة.",
    features: [
      "توزيع إضاءة متساوي",
      "توفير كهربائي",
      "تصميم فاخر",
      "سهولة الصيانة",
      "ضمان شامل"
    ]
  },
  {
    id: "6",
    title: "Impression a La Demand",
    price: "29.99",
    category: "Custom Printing",
    images: [
      "https://static.wixstatic.com/media/998729_822afdce7a40488c91faa0ce292e3767~mv2.png/v1/fill/w_800,h_800,al_c,q_85/collection6.png",
      "https://static.wixstatic.com/media/998729_c123936fa66c4c5fad5e41b1434ff6ad~mv2.jpg/v1/fill/w_800,h_800,al_c,q_85/collection1.jpg",
    ],
    description: "طباعة حسب الطلب بأعلى جودة وسرعة عالية لتلبية احتياجاتك المخصصة.",
    features: [
      "طباعة عالية الجودة",
      "تخصيص كامل",
      "تسليم سريع",
      "أسعار تنافسية",
      "دعم عملاء 24/7"
    ]
  }
];

export default function ProductDetail() {
  const [, params] = useRoute("/product/:id");
  const [selectedImage, setSelectedImage] = useState(0);
  const [isFavorite, setIsFavorite] = useState(false);
  const { language } = useLanguage();
  const { theme } = useTheme();
  const isDark = theme === 'black';

  const productId = params?.id || "1";
  const product = PRODUCTS.find(p => p.id === productId) || PRODUCTS[0];

  const handlePrevImage = () => {
    setSelectedImage((prev) => (prev === 0 ? product.images.length - 1 : prev - 1));
  };

  const handleNextImage = () => {
    setSelectedImage((prev) => (prev === product.images.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className={`min-h-screen pt-32 pb-20 ${isDark ? 'bg-black' : 'bg-white'}`}>
      <div className="container mx-auto px-6">
        {/* Navigation Link */}
        <motion.a
          href="/#collections"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className={`inline-flex items-center gap-2 mb-12 font-black transition-colors ${
            isDark ? 'text-gray-400 hover:text-white' : 'text-gray-600 hover:text-primary'
          }`}
        >
          <ChevronLeft className="w-5 h-5" />
          العودة إلى المجموعات
        </motion.a>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Images Section */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            {/* Main Image */}
            <motion.div
              key={selectedImage}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.4 }}
              className={`relative rounded-3xl overflow-hidden aspect-square shadow-premium-lg border-4 ${
                isDark ? 'border-primary/20' : 'border-primary/10'
              }`}
            >
              <img
                src={product.images[selectedImage]}
                alt={product.title}
                className="w-full h-full object-cover"
              />
              <div className={`absolute inset-0 ${isDark ? 'bg-black/5' : 'bg-white/5'}`} />
            </motion.div>

            {/* Image Navigation */}
            <div className="flex gap-3 justify-center">
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                onClick={handlePrevImage}
                className={`p-3 rounded-full transition-all ${
                  isDark
                    ? 'bg-primary/20 hover:bg-primary/30 text-white'
                    : 'bg-primary/10 hover:bg-primary/20 text-primary'
                }`}
              >
                <ChevronLeft className="w-6 h-6" />
              </motion.button>

              {/* Thumbnail Images */}
              <div className="flex gap-2 flex-1 justify-center">
                {product.images.map((img, idx) => (
                  <motion.button
                    key={idx}
                    whileHover={{ scale: 1.05 }}
                    onClick={() => setSelectedImage(idx)}
                    className={`w-16 h-16 rounded-xl overflow-hidden border-2 transition-all ${
                      selectedImage === idx
                        ? isDark ? 'border-primary' : 'border-primary'
                        : isDark ? 'border-gray-700' : 'border-gray-200'
                    }`}
                  >
                    <img src={img} alt={`Thumbnail ${idx + 1}`} className="w-full h-full object-cover" />
                  </motion.button>
                ))}
              </div>

              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleNextImage}
                className={`p-3 rounded-full transition-all ${
                  isDark
                    ? 'bg-primary/20 hover:bg-primary/30 text-white'
                    : 'bg-primary/10 hover:bg-primary/20 text-primary'
                }`}
              >
                <ChevronRight className="w-6 h-6" />
              </motion.button>
            </div>
          </motion.div>

          {/* Product Info Section */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            {/* Category & Title */}
            <div className="space-y-4">
              <span className="text-primary font-black text-sm uppercase tracking-wider">
                {product.category}
              </span>
              <h1 className={`text-4xl md:text-5xl font-black ${
                isDark ? 'text-white' : 'text-gray-900'
              }`}>
                {product.title}
              </h1>
            </div>

            {/* Price */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="space-y-2"
            >
              <p className={`text-3xl font-black ${isDark ? 'text-primary' : 'text-primary'}`}>
                ${product.price}
              </p>
              <p className={`text-sm font-black ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                شامل ضريبة القيمة المضافة
              </p>
            </motion.div>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className={`text-lg leading-relaxed font-black ${
                isDark ? 'text-gray-300' : 'text-gray-700'
              }`}
            >
              {product.description}
            </motion.p>

            {/* Features */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="space-y-3"
            >
              <p className={`font-black text-sm uppercase tracking-wider ${
                isDark ? 'text-gray-400' : 'text-gray-600'
              }`}>
                المميزات الرئيسية
              </p>
              <ul className="space-y-2">
                {product.features.map((feature, idx) => (
                  <li key={idx} className={`flex items-center gap-3 font-black ${
                    isDark ? 'text-gray-300' : 'text-gray-700'
                  }`}>
                    <span className="w-2 h-2 rounded-full bg-primary" />
                    {feature}
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="flex gap-4 pt-8"
            >
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsFavorite(!isFavorite)}
                className={`w-14 h-14 rounded-full flex items-center justify-center transition-all ${
                  isFavorite
                    ? 'bg-primary text-white'
                    : isDark ? 'bg-gray-900 text-primary hover:bg-gray-800' : 'bg-gray-100 text-primary hover:bg-gray-200'
                }`}
              >
                <Heart className={`w-6 h-6 ${isFavorite ? 'fill-current' : ''}`} />
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`flex-1 rounded-full py-4 font-black text-lg transition-all flex items-center justify-center gap-2 ${
                  isDark
                    ? 'bg-primary text-white hover:bg-primary/90'
                    : 'bg-primary text-white hover:bg-primary/90'
                }`}
              >
                <ShoppingCart className="w-6 h-6" />
                أضف إلى السلة
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`w-14 h-14 rounded-full flex items-center justify-center transition-all ${
                  isDark ? 'bg-gray-900 text-primary hover:bg-gray-800' : 'bg-gray-100 text-primary hover:bg-gray-200'
                }`}
              >
                <Share2 className="w-6 h-6" />
              </motion.button>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
