import { motion } from "framer-motion";
import { useState } from "react";
import { RobotLogo } from "@/components/RobotLogo";
import { Button } from "@/components/ui/button";
import { ArrowDown, ArrowUpRight, Play, Gamepad2, Sparkles, X } from "lucide-react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { useTranslations } from "@/components/LanguageToggle";

export function HeroSection() {
  const [videoOpen, setVideoOpen] = useState(false);
  const t = useTranslations();

  const scrollToSection = (sectionId: string) => () => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section id="home" className="relative isolate flex min-h-[760px] items-center overflow-hidden pt-28 pb-20 md:min-h-[850px]">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -left-32 top-16 h-96 w-96 rounded-full bg-primary/10 blur-[110px]" />
        <div className="absolute right-0 top-1/4 h-[28rem] w-[28rem] rounded-full bg-secondary/10 blur-[130px]" />
        <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-background to-transparent" />
      </div>

      <div className="container relative z-10 mx-auto grid items-center gap-12 px-5 md:grid-cols-[1.05fr_.95fr] md:gap-8 lg:px-8">
        <motion.div
          className="max-w-2xl text-center md:text-left"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: .65, ease: "easeOut" }}
        >
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/[0.07] px-4 py-2 text-xs font-semibold tracking-[.16em] text-primary uppercase">
            <Sparkles className="h-3.5 w-3.5" />
            <span>BEMORA universe</span>
          </div>
          <h1 className="mb-6 text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl lg:text-[4.5rem]">
            {t.heroTitle}
          </h1>
          <p className="mx-auto mb-9 max-w-xl text-base leading-8 text-muted-foreground sm:text-lg md:mx-0">
            {t.heroSubtitle}
          </p>
          <div className="flex flex-wrap justify-center gap-3 md:justify-start">
            <Button
              size="lg"
              onClick={scrollToSection("content")}
              className="h-12 rounded-full bg-primary px-6 font-semibold text-primary-foreground shadow-[0_10px_30px_rgba(69,211,190,.16)] transition-all hover:-translate-y-0.5 hover:bg-primary/90"
            >
              {t.exploreContent}
              <ArrowUpRight className="ml-1 h-4 w-4" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={scrollToSection("games")}
              className="h-12 rounded-full border-border bg-white/[0.03] px-6 font-semibold hover:border-primary/50 hover:bg-primary/10"
            >
              <Gamepad2 className="mr-2 h-4 w-4" />
              {t.playGames}
            </Button>
            <Button
              size="lg"
              variant="ghost"
              onClick={() => window.open("https://bmo-tools.netlify.app/", "_blank", "noopener,noreferrer")}
              className="h-12 rounded-full px-5 text-muted-foreground hover:bg-white/[0.04] hover:text-foreground"
            >
              BMO Tools <ArrowUpRight className="ml-1 h-4 w-4" />
            </Button>
          </div>
          <div className="mt-10 flex items-center justify-center gap-3 text-sm text-muted-foreground md:justify-start">
            <span className="h-px w-9 bg-primary/60" />
            <span>Games · Content · Community</span>
          </div>
        </motion.div>

        <motion.div
          className="relative mx-auto flex w-full max-w-[490px] flex-col items-center"
          initial={{ opacity: 0, scale: .92, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: .8, delay: .12, ease: "easeOut" }}
        >
          <div aria-hidden="true" className="absolute left-1/2 top-1/2 h-[330px] w-[330px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-primary/10 sm:h-[410px] sm:w-[410px]" />
          <div aria-hidden="true" className="absolute left-1/2 top-1/2 h-[270px] w-[270px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-primary/20 sm:h-[350px] sm:w-[350px]" />
          <div className="relative z-10 animate-float">
            <RobotLogo size={390} className="h-auto w-[270px] drop-shadow-[0_28px_34px_rgba(0,0,0,.36)] sm:w-[350px] lg:w-[390px]" />
          </div>
          <div className="relative z-20 -mt-2 flex items-center gap-3 rounded-2xl border border-white/10 bg-[#0d252b]/90 px-5 py-3 shadow-2xl backdrop-blur-xl">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/15 text-primary">
              <Sparkles className="h-4 w-4" />
            </span>
            <div>
              <p className="text-sm font-semibold tracking-wide text-foreground">Meet BMO</p>
              <p className="text-xs text-muted-foreground">Your little digital companion</p>
            </div>
            <span className="ml-3 h-2 w-2 rounded-full bg-primary shadow-[0_0_12px_rgba(69,211,190,.8)]" />
          </div>
          <Button
            variant="ghost"
            onClick={() => setVideoOpen(true)}
            className="mt-5 rounded-full text-sm text-muted-foreground hover:bg-white/[0.05] hover:text-foreground"
          >
            <span className="mr-2 flex h-7 w-7 items-center justify-center rounded-full bg-secondary/15 text-secondary">
              <Play className="h-3 w-3 fill-current" />
            </span>
            {t.watchPromo}
          </Button>
        </motion.div>
      </div>

      <motion.button
        type="button"
        aria-label="Scroll to social links"
        onClick={scrollToSection("social")}
        className="absolute bottom-5 left-1/2 hidden -translate-x-1/2 rounded-full border border-border bg-white/[0.03] p-3 text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary md:block"
        animate={{ y: [0, 5, 0] }}
        transition={{ duration: 2.2, repeat: Infinity }}
      >
        <ArrowDown className="h-4 w-4" />
      </motion.button>

      <Dialog open={videoOpen} onOpenChange={setVideoOpen}>
        <DialogContent className="max-w-4xl overflow-hidden rounded-2xl border-border bg-card p-0">
          <DialogTitle className="sr-only">BEMORA promotional video</DialogTitle>
          <div className="relative aspect-video w-full">
            <iframe
              className="absolute inset-0 h-full w-full"
              src="https://www.youtube.com/embed/B_WnTN1ni3U?autoplay=1"
              title="BEMORA promotional video"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
            <button
              type="button"
              aria-label="Close video"
              className="absolute right-3 top-3 z-10 rounded-full bg-background/80 p-2 text-foreground backdrop-blur hover:text-primary"
              onClick={() => setVideoOpen(false)}
            >
              <X className="h-5 w-5" />
            </button>
          </div>
          <div className="p-5">
            <p className="font-heading text-lg font-semibold">BEMORA <span className="text-primary">Showcase</span></p>
            <p className="mt-1 text-sm text-muted-foreground">Content, games and community — all in one place.</p>
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
}
