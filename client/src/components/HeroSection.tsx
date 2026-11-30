import { motion } from "framer-motion";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { useTranslations } from "@/components/LanguageToggle";

const bmoModelEmbed =
  "https://sketchfab.com/models/7604ab1a89d54f6a8692341d2f475d68/embed?autostart=1&ui_infos=0&ui_controls=1&ui_hint=0&transparent=1";

export function HeroSection() {
  const [videoOpen, setVideoOpen] = useState(false);
  const t = useTranslations();

  const scrollToSection = (sectionId: string) => () => {
    document.getElementById(sectionId)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <section
      id="home"
      className="relative flex min-h-[92svh] items-center overflow-hidden pb-16 pt-24"
    >
      <div className="pointer-events-none absolute inset-0 z-0 grid-pattern opacity-60" />

      <div className="container relative z-10 mx-auto grid items-center gap-12 px-4 py-8 md:grid-cols-[0.92fr_1.08fr] md:gap-16">
        <motion.div
          className="max-w-2xl text-center md:text-left"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
        >
          <p className="mb-5 font-mono text-xs font-bold uppercase tracking-[0.22em] text-primary">
            BEMORA / DIGITAL PLAYGROUND
          </p>

          <h1 className="mb-6 text-4xl font-heading leading-[1.16] tracking-tight sm:text-5xl lg:text-6xl">
            {t.heroTitle}
          </h1>

          <p className="mx-auto mb-9 max-w-xl text-lg leading-relaxed text-muted-foreground md:mx-0 md:text-xl">
            {t.heroSubtitle}
          </p>

          <div className="flex flex-wrap justify-center gap-3 md:justify-start">
            <Button
              size="lg"
              onClick={scrollToSection("content")}
              className="min-h-12 rounded-lg bg-primary px-6 font-bold text-primary-foreground shadow-none transition-transform hover:-translate-y-0.5 hover:bg-primary/90"
            >
              {t.exploreContent}
            </Button>

            <Button
              size="lg"
              variant="outline"
              onClick={() => window.open("https://bmo-tools.netlify.app/", "_blank", "noopener,noreferrer")}
              className="min-h-12 rounded-lg border-border bg-transparent px-6 font-semibold text-foreground hover:border-primary hover:bg-primary/5 hover:text-primary"
            >
              BMO Tools
            </Button>

            <Button
              size="lg"
              variant="ghost"
              onClick={scrollToSection("games")}
              className="min-h-12 rounded-lg px-5 font-semibold text-muted-foreground hover:bg-muted hover:text-foreground"
            >
              {t.playGames || "Explore games"}
            </Button>
          </div>

          <div className="mt-10 flex items-center justify-center gap-3 text-xs text-muted-foreground md:justify-start">
            <span className="h-px w-9 bg-primary/70" />
            <span>Content · Games · Tools</span>
          </div>
        </motion.div>

        <motion.div
          className="mx-auto w-full max-w-[520px]"
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.12 }}
        >
          <div className="hero-model-stage">
            <div className="hero-model-topline">
              <span>BMO / 3D MODEL</span>
              <span>Drag to rotate</span>
            </div>

            <iframe
              className="hero-model-frame"
              title="Interactive 3D BMO model by Kuroi"
              src={bmoModelEmbed}
              loading="lazy"
              allow="autoplay; fullscreen; xr-spatial-tracking"
              allowFullScreen
            />

            <div className="hero-model-credit">
              3D fan model by{" "}
              <a
                href="https://sketchfab.com/3d-models/adventure-time-bmo-7604ab1a89d54f6a8692341d2f475d68"
                target="_blank"
                rel="noopener noreferrer"
              >
                Kuroi on Sketchfab
              </a>
              {" · "}
              <a
                href="https://creativecommons.org/licenses/by/4.0/"
                target="_blank"
                rel="noopener noreferrer"
              >
                CC Attribution
              </a>
              . Fan-made asset; not affiliated with the original rights holder.
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 px-1">
            <span className="font-mono text-[0.65rem] uppercase tracking-[0.16em] text-muted-foreground">
              Your little digital companion
            </span>
            <button
              type="button"
              onClick={() => setVideoOpen(true)}
              className="text-sm font-bold text-primary underline decoration-primary/40 underline-offset-4 transition-colors hover:text-foreground"
            >
              Watch the BEMORA short
            </button>
          </div>
        </motion.div>
      </div>

      <button
        type="button"
        onClick={scrollToSection("social")}
        className="absolute bottom-4 left-1/2 hidden -translate-x-1/2 items-center gap-2 font-mono text-[0.65rem] uppercase tracking-[0.16em] text-muted-foreground transition-colors hover:text-primary md:flex"
        aria-label="Scroll to social links"
      >
        Scroll to explore <span className="text-lg leading-none">↓</span>
      </button>

      <Dialog open={videoOpen} onOpenChange={setVideoOpen}>
        <DialogContent className="w-[min(92vw,430px)] max-w-[430px] overflow-hidden border-border bg-background p-0">
          <DialogTitle className="sr-only">BEMORA promotional YouTube Short</DialogTitle>
          <div className="relative mx-auto aspect-[9/16] max-h-[78dvh] w-full bg-black">
            <iframe
              className="absolute inset-0 h-full w-full"
              src="https://www.youtube.com/embed/B_WnTN1ni3U?autoplay=1&rel=0"
              title="BEMORA promotional YouTube Short"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
}
