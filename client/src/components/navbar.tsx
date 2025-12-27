import { cn } from "@/lib/utils";
import { Menu } from "lucide-react";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { LanguageSwitcher } from "./language-switcher";
import { ThemeSwitcher } from "./theme-switcher";
import { useLanguage } from "@/lib/languageContext";
import { useTheme } from "@/lib/themeContext";
import { translations } from "@/lib/i18n";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const { language } = useLanguage();
  const { theme } = useTheme();
  const t = translations[language];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: t.nav.home, href: "#hero" },
    { name: t.nav.about, href: "#about" },
    { name: t.nav.collections, href: "#collections" },
    { name: t.nav.vision, href: "#vision" },
  ];

  const isDark = theme === 'black';

  return (
    <nav
      className={cn(
        "fixed top-0 w-full z-50 transition-all duration-300",
        isScrolled
          ? isDark
            ? "bg-black/95 backdrop-blur-md shadow-2xl py-4 border-b border-primary/20"
            : "bg-white/95 backdrop-blur-md shadow-premium py-4 border-b border-gray-200"
          : isDark
          ? "bg-black/80 backdrop-blur-md py-6"
          : "bg-white/95 backdrop-blur-md py-6"
      )}
      dir={language === 'ar' ? 'rtl' : language === 'zh' ? 'ltr' : 'ltr'}
    >
      <div className="container mx-auto px-6 flex items-center justify-between">
        {/* Logo with split colors */}
        <div className="flex items-center gap-1 text-2xl font-black tracking-tighter">
          <span className={cn(
            "transition-colors duration-300",
            isDark ? "text-white" : "text-black"
          )}>
            AO
          </span>
          <span className="text-primary font-black">GROUPE</span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className={cn(
                "text-sm font-semibold transition-colors relative group",
                isDark
                  ? "text-gray-300 hover:text-white"
                  : "text-gray-700 hover:text-primary"
              )}
            >
              {link.name}
              <span className="absolute bottom-0 right-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </div>

        {/* Actions */}
        <div className="hidden md:flex items-center gap-2">
          <ThemeSwitcher />
          <LanguageSwitcher />
          <Button className="bg-primary text-white hover:bg-primary/90 hover:shadow-lg rounded-full px-8 py-2 shadow-lg transition-all font-black tracking-wide text-sm">
            {t.nav.contact}
          </Button>
        </div>

        {/* Mobile Nav */}
        <div className="md:hidden flex items-center gap-2">
          <ThemeSwitcher />
          <LanguageSwitcher />
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="text-primary">
                <Menu className="w-6 h-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side={language === 'ar' ? 'right' : 'left'} className={cn(
              "w-[300px] sm:w-[400px]",
              isDark ? "bg-gray-900" : "bg-white"
            )}>
              <nav className="flex flex-col gap-6 mt-10">
                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    className={cn(
                      "text-lg font-semibold transition-colors",
                      isDark ? "text-gray-300 hover:text-white" : "text-gray-700 hover:text-primary"
                    )}
                  >
                    {link.name}
                  </a>
                ))}
                <Button className="w-full bg-primary text-white hover:bg-primary/90 mt-4 font-black">
                  {t.nav.contact}
                </Button>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
}
