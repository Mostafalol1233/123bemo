import { useState } from "react";
import { LanguageToggle, useTranslations } from "@/components/LanguageToggle";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { RobotLogo } from "@/components/RobotLogo";

export function NavBar() {
  const [isOpen, setIsOpen] = useState(false);
  const t = useTranslations();

  const closeMenu = () => setIsOpen(false);
  const scrollToSection = (sectionId: string) => (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth", block: "start" });
    closeMenu();
  };

  const navItems = [
    { name: t.home, href: "#home" },
    { name: t.content, href: "#content" },
    { name: t.games, href: "#games" },
    { name: t.about, href: "#about" },
    { name: t.connect, href: "#connect" },
  ];

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/[0.06] bg-[#07191e]/80 shadow-[0_8px_30px_rgba(0,0,0,.12)] backdrop-blur-2xl">
      <nav className="container mx-auto flex h-[76px] items-center justify-between px-5 lg:px-8">
        <a href="#home" onClick={scrollToSection("home")} className="group flex items-center gap-2.5" aria-label="BEMORA home">
          <RobotLogo size={43} className="transition-transform duration-300 group-hover:-rotate-3 group-hover:scale-105" />
          <span className="font-heading text-[1.35rem] font-bold tracking-[.13em] text-foreground">BEMORA<span className="text-primary">.</span></span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={scrollToSection(item.href.substring(1))}
              className="nav-item text-sm font-medium"
            >
              {item.name}
            </a>
          ))}
          <LanguageToggle />
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <LanguageToggle />
          <Button
            variant="outline"
            size="icon"
            aria-label={isOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={isOpen}
            onClick={() => setIsOpen((open) => !open)}
            className="rounded-xl border-white/10 bg-white/[0.04] text-foreground hover:border-primary/40 hover:bg-primary/10"
          >
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </nav>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: .22 }}
            className="overflow-hidden border-t border-white/[0.06] bg-[#0a2026]/98 backdrop-blur-xl md:hidden"
          >
            <div className="container mx-auto grid gap-1 px-5 py-4">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={scrollToSection(item.href.substring(1))}
                  className="rounded-xl px-4 py-3 text-center text-sm font-medium text-muted-foreground transition-colors hover:bg-primary/10 hover:text-primary"
                >
                  {item.name}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
