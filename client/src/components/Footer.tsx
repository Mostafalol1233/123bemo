import { FaXTwitter, FaFacebookF, FaWhatsapp, FaYoutube } from "react-icons/fa6";
import { useTranslations } from "@/components/LanguageToggle";

export function Footer() {
  const t = useTranslations();

  const scrollToSection = (sectionId: string) => (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    document.getElementById(sectionId)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  const navItems = [
    { name: t.home, href: "#home" },
    { name: t.content, href: "#content" },
    { name: t.games, href: "#games" },
    { name: t.about, href: "#about" },
    { name: t.connect, href: "#connect" },
  ];

  const socialLinks = [
    { icon: FaXTwitter, label: "X", href: "https://x.com/Bemora_BEMO" },
    { icon: FaFacebookF, label: "Facebook", href: "https://www.facebook.com/share/12LQYx45ZEV/" },
    { icon: FaWhatsapp, label: "WhatsApp", href: "https://chat.whatsapp.com/CmQ8KDLZtmz0BmOKoHCzZh" },
    { icon: FaYoutube, label: "YouTube", href: "https://www.youtube.com/@Bemora-site/shorts" },
  ];

  return (
    <footer className="border-t border-border bg-background py-10">
      <div className="container mx-auto px-4">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <a href="#home" onClick={scrollToSection("home")} className="w-fit">
            <span className="font-heading text-2xl tracking-[0.08em] text-primary">BEMORA</span>
            <span className="mt-1 block font-mono text-[0.58rem] uppercase tracking-[0.16em] text-muted-foreground">
              digital playground
            </span>
          </a>

          <nav className="flex flex-wrap gap-x-6 gap-y-3" aria-label="Footer navigation">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={scrollToSection(item.href.substring(1))}
                className="text-sm text-muted-foreground transition-colors hover:text-primary"
              >
                {item.name}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="social-icon flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-card text-muted-foreground hover:border-primary hover:text-primary"
              >
                <social.icon aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>

        <div className="mt-9 flex flex-col gap-3 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} BEMORA. All rights reserved.</p>
          <p>{t.footerText}</p>
          <p>
            3D BMO model by{" "}
            <a
              href="https://sketchfab.com/3d-models/adventure-time-bmo-7604ab1a89d54f6a8692341d2f475d68"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary underline underline-offset-2"
            >
              Kuroi
            </a>
            {" · "}
            <a
              href="https://creativecommons.org/licenses/by/4.0/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary underline underline-offset-2"
            >
              CC BY
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
