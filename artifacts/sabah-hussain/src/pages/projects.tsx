import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Header, Page } from "@/components/site/shell";
import { GITHUB_URL, PAINTINGS, PROJECTS, type Painting } from "@/data/content";

type ProjectTab = "digital" | "paintings";

export default function Projects() {
  const [tab, setTab] = useState<ProjectTab>("digital");
  const [id, setId] = useState(PROJECTS[PROJECTS.length - 1].id);
  const [lightbox, setLightbox] = useState<Painting | null>(null);
  const p = PROJECTS.find((x) => x.id === id) ?? PROJECTS[0];
  const ordered = [...PROJECTS].reverse();

  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightbox]);

  return (
    <>
      <Header />
      <Page>
        <div className="px-6 md:px-10 pt-10 pb-6 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <h1 className="wordmark text-[52px] md:text-[88px]">Projects</h1>
            <div className="flex flex-wrap gap-x-7 gap-y-2 mt-6">
              <button
                onClick={() => setTab("digital")}
                data-testid="button-tab-digital"
                className={`tracked uline ${tab === "digital" ? "on cobalt" : "text-muted-foreground hover:text-foreground"}`}
              >
                Digital Projects ({String(PROJECTS.length).padStart(2, "0")})
              </button>
              <button
                onClick={() => setTab("paintings")}
                data-testid="button-tab-paintings"
                className={`tracked uline ${tab === "paintings" ? "on cobalt" : "text-muted-foreground hover:text-foreground"}`}
              >
                Paintings ({String(PAINTINGS.length).padStart(2, "0")})
              </button>
            </div>
          </div>

          <div className="flex flex-col md:items-end gap-2">
            <p className="max-w-[340px] md:text-right text-[13px] text-muted-foreground leading-relaxed">
              {tab === "digital"
                ? "Independent web applications built for study, counseling, and access."
                : "Works on canvas — studies in color, surface, and brushwork."}
            </p>
            {tab === "digital" && (
              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noreferrer"
                className="tracked uline cobalt w-fit"
                data-testid="link-projects-github"
              >
                GitHub (@sabah3051) ↗
              </a>
            )}
          </div>
        </div>

        <AnimatePresence mode="wait">
          {tab === "digital" ? (
            <motion.div
              key="digital"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.35 }}
              className="grid lg:grid-cols-[1fr_1fr] border-t border-border"
            >
              <ul className="lg:border-r border-border">
                {ordered.map((x) => {
                  const on = x.id === id;
                  return (
                    <li key={x.id} className="border-b border-border">
                      <button
                        onClick={() => setId(x.id)}
                        data-testid={`button-project-${x.id}`}
                        className={`group w-full text-left grid grid-cols-[44px_1fr_auto] gap-4 items-baseline px-6 md:px-10 py-5 transition-colors ${on ? "cobalt" : "hover:text-[#1E2BC8]"}`}
                      >
                        <span className="tracked text-muted-foreground">{x.n}</span>
                        <span>
                          <span className="block text-[17px] md:text-[19px] font-semibold tracking-tight leading-snug">{x.title}</span>
                          <span className="block text-[13px] text-muted-foreground mt-1">{x.org}</span>
                        </span>
                        <span className="tracked text-muted-foreground">{x.years}</span>
                      </button>
                      <AnimatePresence initial={false}>
                        {on && (
                          <motion.div
                            className="lg:hidden overflow-hidden"
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                          >
                            <div className="px-6 pb-8 pl-[84px]">
                              <Detail p={x} />
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </li>
                  );
                })}
              </ul>
              <div className="hidden lg:block px-14 py-12 lg:sticky lg:top-0 self-start">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={p.id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.45 }}
                  >
                    <div className="wordmark text-[120px] text-[#1E2BC8] leading-none mb-6">{p.n}</div>
                    <h2 className="wordmark text-[38px] mb-8">{p.title}</h2>
                    <Detail p={p} />
                  </motion.div>
                </AnimatePresence>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="paintings"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.35 }}
              className="border-t border-border px-6 md:px-10 py-10 md:py-14"
              data-testid="gallery-paintings"
            >
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
                {PAINTINGS.map((art, i) => (
                  <motion.figure
                    key={art.id}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.08, duration: 0.5 }}
                    className="group"
                  >
                    <button
                      type="button"
                      onClick={() => setLightbox(art)}
                      data-testid={`button-painting-${art.id}`}
                      className="block w-full overflow-hidden border border-border bg-[#F3F1EC] focus:outline-none focus:ring-2 focus:ring-[#1E2BC8]"
                    >
                      <img
                        src={art.src}
                        alt={art.alt}
                        className="w-full aspect-square object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                      />
                    </button>
                    <figcaption className="flex items-baseline justify-between mt-3 pt-2 border-t border-border">
                      <span className="text-[14px] font-medium group-hover:text-[#1E2BC8] transition-colors">{art.title}</span>
                      <span className="tracked text-muted-foreground">{art.n} · Canvas</span>
                    </figcaption>
                  </motion.figure>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </Page>

      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setLightbox(null)}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-[2px] flex items-center justify-center p-6 md:p-12"
            data-testid="modal-painting-lightbox"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.3 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-[820px] w-full flex flex-col items-center"
            >
              <img
                src={lightbox.src}
                alt={lightbox.alt}
                className="max-h-[78vh] w-auto object-contain shadow-2xl"
              />
              <div className="w-full flex items-center justify-between mt-4 text-[#FAF9F6]">
                <span className="tracked">{lightbox.n} — {lightbox.title}</span>
                <button
                  type="button"
                  onClick={() => setLightbox(null)}
                  className="tracked uline text-[#FAF9F6]"
                  data-testid="button-close-lightbox"
                >
                  Close (Esc)
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function Detail({ p }: { p: (typeof PROJECTS)[number] }) {
  return (
    <div data-testid={`detail-project-${p.id}`}>
      <dl className="grid grid-cols-3 gap-4 border-y border-border py-4 mb-6">
        {[["Role", p.role], ["Place", p.place], ["Years", p.years]].map(([k, v]) => (
          <div key={k}>
            <dt className="tracked text-muted-foreground mb-1">{k}</dt>
            <dd className="text-[13px] leading-snug">{v}</dd>
          </div>
        ))}
      </dl>
      <p className="serif text-[19px] leading-[1.55] mb-6">{p.summary}</p>
      <ul className="space-y-2.5 text-[14.5px] leading-relaxed">
        {p.points.map((pt) => (
          <li key={pt} className="grid grid-cols-[18px_1fr]">
            <span className="cobalt">—</span>
            <span>{pt}</span>
          </li>
        ))}
      </ul>
      <div className="flex flex-wrap gap-2 mt-8">
        {p.tags.map((t) => (
          <span key={t} className="tracked border border-border px-2.5 py-1 text-muted-foreground">
            {t}
          </span>
        ))}
      </div>
      {(p.url || p.repoUrl) && (
        <div className="mt-8 pt-5 border-t border-border flex flex-wrap items-center gap-x-7 gap-y-2">
          {p.url && (
            <a
              href={p.url}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-2 tracked uline cobalt"
              data-testid={`link-project-live-${p.id}`}
            >
              {p.urlLabel ?? "Visit Project"} <span className="inline-block group-hover:translate-x-1 transition-transform">→</span>
            </a>
          )}
          {p.repoUrl && (
            <a
              href={p.repoUrl}
              target="_blank"
              rel="noreferrer"
              className="tracked uline text-muted-foreground hover:text-foreground"
              data-testid={`link-project-repo-${p.id}`}
            >
              GitHub ↗
            </a>
          )}
        </div>
      )}
    </div>
  );
}
