import { ArrowUpRight } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-primary text-white py-16">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-2">
            <h2 className="text-3xl font-bold tracking-tighter mb-6">
              AO <span className="text-secondary">GROUPE</span>
            </h2>
            <p className="text-gray-400 max-w-sm text-lg leading-relaxed">
              شريكك الموثوق للحلول المنزلية المبتكرة في الجزائر. نبتكر لنمط حياة أفضل.
            </p>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-6 text-secondary">روابط سريعة</h3>
            <ul className="space-y-4">
              {['الرئيسية', 'من نحن', 'المجموعات', 'رؤيتنا'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-gray-400 hover:text-white transition-colors flex items-center gap-2 group">
                    <span className="group-hover:-translate-x-1 transition-transform">{item}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-6 text-secondary">تواصل معنا</h3>
            <ul className="space-y-4 text-gray-400">
              <li>Alger, Algérie</li>
              <li>contact@aogroupe.com</li>
              <li>+213 123 456 789</li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">
          <p>© 2025 AO Groupe. جميع الحقوق محفوظة.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">سياسة الخصوصية</a>
            <a href="#" className="hover:text-white transition-colors">الشروط والأحكام</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
