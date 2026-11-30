import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { FaFacebookF, FaYoutube } from "react-icons/fa6";
import { useTranslations } from "@/components/LanguageToggle";

type ContentType = "all" | "youtube" | "facebook";

const contentItems = [
  {
    id: 1,
    type: "youtube" as const,
    title: "BEMORA YouTube Short",
    videoId: "920D9DjKgCo",
    url: "https://youtube.com/shorts/920D9DjKgCo",
  },
  {
    id: 2,
    type: "facebook" as const,
    title: "BEMORA on Facebook",
    description: "Watch the featured video and join the conversation on Facebook.",
    url: "https://www.facebook.com/share/v/1NJHjVxyaB/",
  },
  {
    id: 3,
    type: "youtube" as const,
    title: "BEMORA Promo Short",
    videoId: "B_WnTN1ni3U",
    url: "https://youtube.com/shorts/B_WnTN1ni3U",
  },
  {
    id: 4,
    type: "youtube" as const,
    title: "Latest BEMORA Short",
    videoId: "Ql7tURnDdzk",
    url: "https://youtube.com/shorts/Ql7tURnDdzk",
  },
];

export function ContentShowcase() {
  const [activeFilter, setActiveFilter] = useState<ContentType>("all");
  const t = useTranslations();

  const filteredContent =
    activeFilter === "all"
      ? contentItems
      : contentItems.filter((item) => item.type === activeFilter);

  const filters: { label: string; value: ContentType }[] = [
    { label: "All", value: "all" },
    { label: "YouTube", value: "youtube" },
    { label: "Facebook", value: "facebook" },
  ];

  return (
    <section id="content" className="bg-background py-20">
      <div className="container mx-auto px-4">
        <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="mb-3 font-mono text-xs font-bold uppercase tracking-[0.2em] text-primary">
              From the BEMORA channels
            </p>
            <h2 className="text-3xl font-heading leading-tight sm:text-4xl">
              {t.contentTitle || "Latest content"}
            </h2>
            <p className="mt-4 max-w-xl leading-relaxed text-muted-foreground">
              Videos and posts, shown in their original format instead of cropped into generic thumbnails.
            </p>
          </div>

          <div className="flex w-fit gap-1 rounded-lg border border-border bg-muted/70 p-1" role="group" aria-label="Filter content">
            {filters.map((filter) => (
              <Button
                key={filter.value}
                type="button"
                size="sm"
                variant="ghost"
                aria-pressed={activeFilter === filter.value}
                onClick={() => setActiveFilter(filter.value)}
                className={
                  activeFilter === filter.value
                    ? "rounded-md bg-primary font-bold text-primary-foreground hover:bg-primary/90 hover:text-primary-foreground"
                    : "rounded-md text-muted-foreground hover:bg-background hover:text-foreground"
                }
              >
                {filter.label}
              </Button>
            ))}
          </div>
        </div>

        <motion.div
          layout
          className="grid grid-cols-1 items-start gap-5 sm:grid-cols-2 xl:grid-cols-4"
        >
          <AnimatePresence mode="popLayout">
            {filteredContent.map((item) => (
              <motion.article
                key={item.id}
                layout
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 8 }}
                transition={{ duration: 0.22 }}
                className="content-card overflow-hidden rounded-xl bg-card"
              >
                {item.type === "youtube" ? (
                  <>
                    <div className="youtube-short-frame">
                      <iframe
                        src={`https://www.youtube.com/embed/${item.videoId}?rel=0&modestbranding=1`}
                        title={item.title}
                        loading="lazy"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        allowFullScreen
                      />
                    </div>
                    <div className="flex items-center justify-between gap-3 p-4">
                      <div className="min-w-0">
                        <div className="mb-1 flex items-center gap-2 text-xs font-semibold text-primary">
                          <FaYoutube aria-hidden="true" />
                          <span>YouTube Short</span>
                        </div>
                        <h3 className="truncate text-sm font-bold">{item.title}</h3>
                      </div>
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="shrink-0 text-xs font-bold text-muted-foreground underline decoration-border underline-offset-4 transition-colors hover:text-primary"
                      >
                        Open
                      </a>
                    </div>
                  </>
                ) : (
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="facebook-content-card min-h-[300px] gap-8"
                  >
                    <div>
                      <div className="facebook-content-mark mb-7">
                        <FaFacebookF className="text-2xl" aria-hidden="true" />
                      </div>
                      <p className="mb-2 font-mono text-[0.65rem] font-bold uppercase tracking-[0.18em] text-primary">
                        Facebook post
                      </p>
                      <h3 className="mb-3 text-xl font-heading leading-snug">{item.title}</h3>
                      <p className="text-sm leading-relaxed text-muted-foreground">{item.description}</p>
                    </div>
                    <span className="inline-flex items-center gap-2 text-sm font-bold text-primary">
                      Open Facebook post <span aria-hidden="true">↗</span>
                    </span>
                  </a>
                )}
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        <div className="mt-10 flex justify-center">
          <a
            href="https://www.youtube.com/@Bemora-site"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-bold text-primary underline decoration-primary/40 underline-offset-4 transition-colors hover:text-foreground"
          >
            More from BEMORA on YouTube
          </a>
        </div>
      </div>
    </section>
  );
}
