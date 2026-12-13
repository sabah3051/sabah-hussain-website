import { Link } from "wouter";
import { motion } from "framer-motion";
import { useResume } from "@/components/site/shell";
import { LINKEDIN_URL, PAINTINGS, PROJECTS, WRITINGS } from "@/data/content";

const ease = [0.2, 0.7, 0.2, 1] as const;

export default function Home() {
  const openResume = useResume();
  const links = [
    { href: "/writings", label: "Writings", meta: String(WRITINGS.length).padStart(2, "0") },
    { href: "/projects", label: "Projects", meta: String(PROJECTS.length + PAINTINGS.length).padStart(2, "0") },
    { href: "/about", label: "About", meta: "—" },
  ];
  return (
    <div className="min-h-[100dvh] flex flex-col justify-between max-w-[760px] px-6 md:px-14 pt-8 pb-8">
      <div>
        <motion.h1 initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease }}
          className="wordmark text-[16vw] sm:text-[12vw] md:text-[84px] lg:text-[96px]" data-testid="text-wordmark">
          Sabah<br />Hussain
        </motion.h1>
        <div className="tracked text-muted-foreground mt-3">Economics, Risk &amp; Research</div>
      </div>

      <nav className="my-10 md:my-0 max-w-[520px]">
        {links.map((l, i) => (
          <motion.div key={l.href} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 + i * 0.08, duration: 0.7, ease }}>
            <Link href={l.href} data-testid={`link-home-${l.label.toLowerCase()}`}
              className="group flex items-baseline justify-between border-t border-border py-3">
              <span className="text-[28px] md:text-[34px] font-semibold tracking-tight group-hover:text-[#1E2BC8] transition-colors">{l.label}</span>
              <span className="tracked text-muted-foreground group-hover:translate-x-[-6px] transition-transform">{l.meta}</span>
            </Link>
          </motion.div>
        ))}
        <motion.button initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.54, duration: 0.7, ease }}
          onClick={openResume} data-testid="button-home-resume"
          className="group w-full flex items-baseline justify-between border-y border-border py-3 text-left">
          <span className="text-[28px] md:text-[34px] font-semibold tracking-tight cobalt">Resume <span className="inline-block group-hover:translate-x-2 transition-transform">→</span></span>
          <span className="tracked text-muted-foreground">PDF</span>
        </motion.button>
      </nav>

      <div className="text-[12.5px] leading-relaxed text-muted-foreground">
        <div className="tracked text-foreground mb-1.5">Contact</div>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
          <a href="mailto:sabahussain81@gmail.com" className="uline inline-block" data-testid="link-email">sabahussain81@gmail.com</a>
          <a href={LINKEDIN_URL} target="_blank" rel="noreferrer" className="uline inline-block" data-testid="link-home-linkedin">LinkedIn ↗</a>
        </div>
      </div>
    </div>
  );
}
