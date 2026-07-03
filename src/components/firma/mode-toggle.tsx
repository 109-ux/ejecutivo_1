"use client";

import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";

export function ModeToggle({ className }: { className?: string }) {
  const { resolvedTheme, setTheme } = useTheme();

  const isDark = resolvedTheme === "dark";

  return (
    <Button
      variant="ghost"
      size="icon"
      className={className}
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label={isDark ? "Activar modo día" : "Activar modo noche"}
      title={isDark ? "Modo día" : "Modo noche"}
      // next-themes applies the class to <html> after hydration; the icon
      // switches cleanly without a hydration mismatch because both states
      // render valid markup and suppressHydrationWarning is set on <html>.
    >
      {/* Render both icons; CSS toggles which shows based on .dark on <html> */}
      <Sun className="size-5 hidden dark:block" strokeWidth={1.75} />
      <Moon className="size-5 block dark:hidden" strokeWidth={1.75} />
    </Button>
  );
}
