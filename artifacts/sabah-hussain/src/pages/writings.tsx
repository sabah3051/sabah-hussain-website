import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Header, Page } from "@/components/site/shell";
import { CATEGORIES, SUBSTACK_URL, WRITINGS } from "@/data/content";

export default function Writings() {
  const [cat, setCat] = useState("All");
  const [query, setQuery] = useState("");
  const list = useMemo(() => {
    const byCat = cat === "All" ? WRITINGS : WRITINGS.filter((w) => w.category === cat);
    const q = query.trim().toLowerCase();
    if (!q) return byCat;
    return byCat.filter((w) => w.title.toLowerCase().includes(q) || (w.subtitle?.toLowerCase().includes(q) ?? false));
  }, [cat, query]);
  const [activeId, setActiveId] = useState(WRITINGS[0].id);
  const active = list.find((w) => w.id === activeId) ?? list[0] ?? WRITINGS[0];
  const isPoem = active.category === "Poetry";

  const select = (id: string) => {
    setActiveId(id);
    if (window.innerWidth < 768) document.getElementById("reader")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <Header />
      <Page>
        <div className="grid md:grid-cols-[380px_1fr] lg:grid-cols-[420px_1fr]">
          <aside className="px-6 md:px-10 py-8 md:border-r border-border md:sticky md:top-0 md:h-[calc(100dvh-110px)] md:flex md:flex-col">
            <div className="flex flex-wrap gap-x-5 gap-y-2 mb-5">
              {CATEGORIES.map((c) => (
                <button key={c} onClick={() => setCat(c)} data-testid={`button-filter-${c}`}
                  className={`tracked uline ${cat === c ? "on cobalt" : "text-muted-foreground hover:text-foreground"}`}>{c}</button>
              ))}
            </div>
            <div className="mb-5">
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Filter by title..."
                aria-label="Filter writings by title"
                data-testid="input-filter-writings"
                className="w-full bg-transparent border-b border-border pb-2 text-[13.5px] placeholder:text-muted-foreground/70 focus:outline-none focus:border-[#1E2BC8] transition-colors"
              />
            </div>
            <ul className="border-t border-border md:overflow-y-auto md:flex-1 md:pr-2">
              {list.map((w) => {
                const on = w.id === active.id;
                return (
                  <li key={w.id}>
                    <button onClick={() => select(w.id)} data-testid={`button-writing-${w.id}`}
                      className={`w-full text-left flex justify-between items-baseline gap-4 py-3 border-b border-border transition-colors ${on ? "cobalt" : "hover:text-[#1E2BC8]"}`}>
                      <span className="text-[15px] font-medium leading-snug">{w.title}</span>
                      <span className={`tracked shrink-0 ${on ? "" : "text-muted-foreground"}`}>{w.format}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
            <div className="flex items-center justify-between pt-5 text-[12px] text-muted-foreground shrink-0">
              <span>{list.length} {list.length === 1 ? "piece" : "pieces"}</span>
              <a href={SUBSTACK_URL} target="_blank" rel="noreferrer" className="tracked uline hover:text-[#1E2BC8]" data-testid="link-writings-substack">
                Substack ↗
              </a>
            </div>
          </aside>

          <section id="reader" className="px-6 md:px-14 lg:px-24 py-10 md:py-16 border-t md:border-t-0 border-border">
            <AnimatePresence mode="wait">
              <motion.article key={active.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.45, ease: [0.2, 0.7, 0.2, 1] }} className="max-w-[640px]" data-testid="article-writing">
                <div className="tracked text-muted-foreground flex gap-4">
                  <span className="cobalt">{active.category}</span><span>{active.date}</span>
                </div>
                <h1 className="wordmark text-[34px] md:text-[52px] leading-[0.98] mt-5 mb-6">{active.title}</h1>
                {active.subtitle && (
                  <p className="serif italic text-[19px] md:text-[21px] leading-[1.45] text-muted-foreground mb-10">
                    {active.subtitle}
                  </p>
                )}
                {isPoem ? (
                  <div className="serif text-[19px] md:text-[21px] leading-[1.75] space-y-2 mt-8">
                    {active.body.map((line, i) => <p key={i}>{line}</p>)}
                  </div>
                ) : (
                  <div className="prose-ed serif text-[19px] md:text-[20px] leading-[1.66] mt-8">
                    {active.body.map((p, i) => <p key={i}>{p}</p>)}
                  </div>
                )}
                {active.footnotes && active.footnotes.length > 0 && (
                  <ol className="mt-10 pt-6 border-t border-border space-y-2 text-[14px] leading-relaxed text-muted-foreground serif">
                    {active.footnotes.map((fn, idx) => (
                      <li key={idx}>
                        <span className="tracked cobalt mr-2">[{idx + 1}]</span>
                        {fn}
                      </li>
                    ))}
                  </ol>
                )}
                <div className="mt-12 pt-4 border-t border-border flex items-center justify-between gap-4">
                  <span className="tracked text-muted-foreground">— S.H.</span>
                  <a href={active.url} target="_blank" rel="noreferrer" className="tracked uline cobalt" data-testid="link-read-substack">
                    Read on Substack →
                  </a>
                </div>
              </motion.article>
            </AnimatePresence>
          </section>
        </div>
      </Page>
    </>
  );
}
