import { useTheme, Theme } from "@/lib/themeContext";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Palette } from "lucide-react";

export function ThemeSwitcher() {
  const { theme, setTheme } = useTheme();

  const themes: { code: Theme; label: string; color: string }[] = [
    { code: 'red', label: 'أحمر / Red', color: 'bg-red-500' },
    { code: 'blue', label: 'أزرق / Blue', color: 'bg-blue-500' },
    { code: 'black', label: 'أسود / Black', color: 'bg-black' },
    { code: 'gold', label: 'ذهبي / Gold', color: 'bg-yellow-500' },
  ];

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="hover:bg-opacity-20 transition-all"
          style={{
            color: 'var(--color-primary)',
          }}
        >
          <Palette className="w-5 h-5" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-48">
        {themes.map((t) => (
          <DropdownMenuItem
            key={t.code}
            onClick={() => setTheme(t.code)}
            className={theme === t.code ? "bg-opacity-20" : ""}
          >
            <div className="flex items-center gap-3 w-full">
              <div className={`w-4 h-4 rounded-full ${t.color}`} />
              <span className={theme === t.code ? "font-bold" : ""}>{t.label}</span>
            </div>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
