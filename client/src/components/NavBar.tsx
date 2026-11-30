import { useState } from "react";
import { LanguageToggle, useTranslations } from "@/components/LanguageToggle";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export function NavBar() {
  const [isOpen, setIsOpen] = useState(false);
  const t = useTranslations();

  const closeMenu = () => setIsOpen(false);

  const scrollToSection = (sectionId: string) => (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    document.getElementById(sectionId)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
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
    <header className="fixed z-50 w-full border-b border-border/70 bg-background/90 backdrop-blur-md">
      <nav className="container mx-auto flex items-center justify-between px-4 py-3.5" aria-label="Main navigation">
        <a
          href="#home"
          onClick={scrollToSection("home")}
          className="group flex items-center gap-3"
          aria-label="BEMORA home"
        >
          <span className="font-heading text-xl tracking-[0.08em] text-primary transition-colors group-hover:text-foreground sm:text-2xl">
            BEMORA
          </span>
          <span className="hidden border-l border-border pl-3 font-mono text-[0.58rem] uppercase leading-tight tracking-[0.14em] text-muted-foreground lg:block">
            digital<br />playground
          </span>
        </a>

        <div className="hidden items-center gap-7 md:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={scrollToSection(item.href.substring(1))}
              className="nav-item text-sm font-semibold"
            >
              {item.name}
            </a>
          ))}
          <LanguageToggle />
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <LanguageToggle />
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={() => setIsOpen((open) => !open)}
            className="text-foreground hover:bg-muted hover:text-primary"
            aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isOpen}
            aria-controls="mobile-navigation"
          >
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </nav>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-navigation"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden border-t border-border bg-background md:hidden"
          >
            <div className="container mx-auto grid gap-1 px-4 py-3">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={scrollToSection(item.href.substring(1))}
                  className="rounded-md px-3 py-3 text-sm font-semibold text-muted-foreground transition-colors hover:bg-muted hover:text-primary"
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
