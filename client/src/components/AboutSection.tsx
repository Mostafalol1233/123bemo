import { motion } from "framer-motion";
import bmoStill from "@assets/5f6bfebca549bf0ac706a4c2f6ad9d1c_1752086091371.jpg";
import { useTranslations } from "@/components/LanguageToggle";

export function AboutSection() {
  const t = useTranslations();

  const stats = [
    { value: "150+", label: t.videos || "Videos" },
    { value: "15K+", label: t.followers || "Followers" },
    { value: "3+", label: t.years || "Years" },
    { value: "4", label: t.platforms || "Platforms" },
  ];

  return (
    <section id="about" className="relative overflow-hidden bg-muted py-20">
      <div className="container relative z-10 mx-auto px-4">
        <div className="grid items-center gap-12 md:grid-cols-[0.85fr_1.15fr] md:gap-16">
          <motion.div
            className="mx-auto w-full max-w-md"
            initial={{ opacity: 0, x: -18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5 }}
          >
            <div className="overflow-hidden rounded-2xl border border-border bg-background p-2">
              <img
                src={bmoStill}
                alt="BMO from Adventure Time in a playful costume"
                className="aspect-square w-full rounded-xl object-cover"
                loading="lazy"
              />
            </div>
            <p className="mt-3 text-center font-mono text-[0.65rem] uppercase tracking-[0.15em] text-muted-foreground">
              A little bit of BMO energy
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5 }}
          >
            <p className="mb-3 font-mono text-xs font-bold uppercase tracking-[0.2em] text-primary">
              The person behind the pixels
            </p>
            <h2 className="mb-6 text-3xl font-heading sm:text-4xl">
              <span className="text-primary">{t.aboutTitle}</span>
            </h2>

            <div className="max-w-2xl space-y-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
              <p>
                {t.aboutDescription1 || "Welcome to my digital universe! I'm the creator behind BEMORA, passionate about technology, gaming, and creating engaging content that connects with audiences across multiple platforms."}
              </p>
              <p>
                {t.aboutDescription2 || "What began as a hobby has evolved into a dedicated journey of content creation, where I share my experiences, insights, and entertainment with a growing community of followers."}
              </p>
              <p>
                {t.aboutDescription3 || "My mission is to create content that not only entertains but also informs and inspires. Whether you're here for tech reviews, gaming streams, or just to connect with like-minded individuals, BEMORA is your digital home."}
              </p>
            </div>

            <div className="mt-9 grid grid-cols-2 border-y border-border sm:grid-cols-4">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  className={`py-5 text-left ${index > 0 ? "border-l border-border pl-4 sm:pl-5" : ""}`}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.35, delay: index * 0.06 }}
                >
                  <h3 className="mb-1 font-mono text-2xl font-bold tabular-nums text-primary sm:text-3xl">
                    {stat.value}
                  </h3>
                  <p className="text-xs text-muted-foreground sm:text-sm">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
