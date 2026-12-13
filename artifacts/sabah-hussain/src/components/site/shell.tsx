import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { Link, useLocation } from "wouter";
import { AnimatePresence, motion } from "framer-motion";
import { X, Download, ExternalLink } from "lucide-react";
import { RESUME_URL } from "@/data/content";

const ResumeCtx = createContext<() => void>(() => {});
export const useResume = () => useContext(ResumeCtx);

export function ResumeProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, []);
  return (
    <ResumeCtx.Provider value={() => setOpen(true)}>
      {children}
      <AnimatePresence>
        {open && (
          <motion.div className="fixed inset-0 z-50 flex justify-end" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="absolute inset-0 bg-[#141210]/30" onClick={() => setOpen(false)} data-testid="overlay-resume" />
            <motion.aside
              initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }}
              transition={{ duration: 0.55, ease: [0.2, 0.7, 0.2, 1] }}
              className="relative h-[100dvh] w-full max-w-[860px] bg-[#FAF9F6] border-l border-border flex flex-col"
            >
              <div className="flex items-center justify-between px-6 md:px-8 py-5 border-b border-border gap-4">
                <div>
                  <div className="wordmark text-xl">Resume</div>
                  <div className="tracked text-muted-foreground mt-1">Sabah Hussain — PDF</div>
                </div>
                <div className="flex items-center gap-5">
                  <a href={RESUME_URL} target="_blank" rel="noreferrer" className="tracked flex items-center gap-1.5 uline" data-testid="link-resume-open">
                    <ExternalLink size={12} /> <span className="hidden sm:inline">Open</span>
                  </a>
                  <a href={RESUME_URL} download="Sabah_Hussain_Resume.pdf" className="tracked flex items-center gap-1.5 cobalt uline" data-testid="link-resume-download">
                    <Download size={12} /> Download PDF
                  </a>
                  <button onClick={() => setOpen(false)} aria-label="Close" data-testid="button-resume-close" className="p-1 hover:text-[#1E2BC8] transition-colors">
                    <X size={18} />
                  </button>
                </div>
              </div>
              <div className="flex-1 bg-[#EFECE5] p-3 md:p-6">
                <iframe title="Sabah Hussain Resume" src={`${RESUME_URL}#view=FitH`} className="w-full h-full bg-white border border-border" data-testid="frame-resume" />
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </ResumeCtx.Provider>
  );
}

const NAV = [
  { href: "/writings", label: "Writings" },
  { href: "/projects", label: "Projects" },
  { href: "/about", label: "About" },
];

export function Header() {
  const [loc] = useLocation();
  const openResume = useResume();
  const [menu, setMenu] = useState(false);
  useEffect(() => setMenu(false), [loc]);
  return (
    <header className="px-6 md:px-10 pt-7 pb-6 flex items-start justify-between gap-6 border-b border-border">
      <Link href="/" className="block" data-testid="link-home">
        <div className="wordmark text-[26px] md:text-[30px]">Sabah Hussain</div>
        <div className="tracked text-muted-foreground mt-2">Economics, Risk &amp; Research</div>
      </Link>
      <nav className="hidden md:flex gap-8 pt-1.5 text-[14px]">
        {NAV.map((n) => (
          <Link key={n.href} href={n.href} data-testid={`link-nav-${n.label.toLowerCase()}`}
            className={`uline ${loc.startsWith(n.href) ? "on cobalt" : ""}`}>{n.label}</Link>
        ))}
        <button onClick={openResume} className="uline cobalt" data-testid="button-nav-resume">Resume</button>
      </nav>
      <button className="md:hidden tracked pt-2" onClick={() => setMenu(!menu)} data-testid="button-menu">{menu ? "Close" : "Menu"}</button>
      <AnimatePresence>
        {menu && (
          <motion.nav initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
            className="md:hidden fixed inset-x-0 top-[96px] z-40 bg-[#FAF9F6] border-y border-border px-6 py-6 flex flex-col gap-4">
            {NAV.map((n) => (
              <Link key={n.href} href={n.href} className={`wordmark text-4xl ${loc.startsWith(n.href) ? "cobalt" : ""}`}>{n.label}</Link>
            ))}
            <button onClick={openResume} className="wordmark text-4xl cobalt text-left">Resume →</button>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}

export function Page({ children }: { children: ReactNode }) {
  return (
    <motion.main initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: [0.2, 0.7, 0.2, 1] }}>
      {children}
    </motion.main>
  );
}
