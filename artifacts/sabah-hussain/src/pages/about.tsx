import type { ReactNode } from "react";
import { Header, Page, useResume } from "@/components/site/shell";
import { GITHUB_URL, LINKEDIN_URL, RESUME_URL, SUBSTACK_URL } from "@/data/content";

function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <section className="grid md:grid-cols-[160px_1fr] gap-3 md:gap-10 py-7 border-t border-border">
      <h2 className="tracked text-muted-foreground pt-1">{label}</h2>
      <div className="text-[15px] leading-relaxed">{children}</div>
    </section>
  );
}

export default function About() {
  const openResume = useResume();
  return (
    <>
      <Header />
      <Page>
        <div className="max-w-[760px] mx-auto px-6 py-14 md:py-20">
          <p className="serif text-[24px] md:text-[29px] leading-[1.36] mb-14" data-testid="text-bio">
            Sabah Hussain is interested in problems relating primarily to economics, climate change, industrial policy and
            how technology plays a role in developing industry and reshaping labor and societal configurations. She has
            experience in technology consulting (implementation) and underwriting (real estate accounts through the lens of
            climate risks) but considers herself to be a researcher. She is always looking for opportunities to serve so if
            there is a way she can offer her services pro-bono, please drop her a note at{" "}
            <a href="mailto:sabahussain81@gmail.com" className="uline cobalt">sabahussain81@gmail.com</a>.
          </p>

          <div className="flex flex-wrap items-center gap-x-8 gap-y-3 mb-14">
            <button onClick={openResume} data-testid="button-about-resume" className="group wordmark text-[34px] md:text-[44px] cobalt">
              Resume <span className="inline-block group-hover:translate-x-2 transition-transform">→</span>
            </button>
            <a href={RESUME_URL} download="Sabah_Hussain_Resume.pdf" className="tracked uline" data-testid="link-about-download">Download PDF</a>
            <a href={RESUME_URL} target="_blank" rel="noreferrer" className="tracked uline text-muted-foreground" data-testid="link-about-open">Open in new tab</a>
          </div>

          <Row label="Education">
            <div className="font-semibold">University of Illinois at Urbana-Champaign</div>
            <div>B.A. in Economics, May 2021 <span className="text-muted-foreground">· GPA 3.33/4.0</span></div>
          </Row>
          <Row label="Experience">
            {[
              ["Chubb", "Major Accounts Property Underwriting", "San Francisco · 2023–24"],
              ["Maryville Consulting Group", "Consultant", "St. Louis · 2021"],
              ["Discover Financial Services", "Cloud Compliance", "Chicago · 2020"],
              ["Illinois Business Consulting", "Operations Director", "UIUC · 2020"],
              ["National Rural Support Programme", "Fellow", "Islamabad · 2019"],
              ["Enactus", "Decreasing the Distance", "UIUC · 2017–21"],
            ].map(([o, r, w]) => (
              <div key={o} className="flex flex-col sm:flex-row sm:justify-between gap-x-4 py-1.5">
                <span><span className="font-semibold">{o}</span> <span className="text-muted-foreground">— {r}</span></span>
                <span className="tracked text-muted-foreground sm:pt-1">{w}</span>
              </div>
            ))}
          </Row>
          <Row label="Research">
            Research Assistant to Professor Sundiata Cha-Jua — History and Contemporary Politics.
          </Row>
          <Row label="Honors">
            <ul className="space-y-1.5">
              <li>2018 Global Teen Leader awardee <span className="text-muted-foreground">— 1 of 20 from 500+ applicants</span></li>
              <li>14 Illinois Teen Entrepreneurs to Watch</li>
              <li>Undergraduate Research Symposium 2019 Presenter</li>
              <li>Dean's List, Spring 2020</li>
            </ul>
          </Row>
          <Row label="Skills">
            {["R Programming", "DivvyCloud", "Python", "reStructuredText", "Sphinx", "Jira", "Jenkins", "ServiceNow"].join("  ·  ")}
          </Row>
          <Row label="Links">
            <div className="flex flex-wrap gap-x-6 gap-y-2">
              <a href={LINKEDIN_URL} target="_blank" rel="noreferrer" className="uline w-fit" data-testid="link-about-linkedin">LinkedIn</a>
              <a href={GITHUB_URL} target="_blank" rel="noreferrer" className="uline w-fit" data-testid="link-about-github">GitHub</a>
              <a href={SUBSTACK_URL} target="_blank" rel="noreferrer" className="uline w-fit" data-testid="link-about-substack">Substack</a>
            </div>
          </Row>
          <Row label="Contact">
            <a href="mailto:sabahussain81@gmail.com" className="uline cobalt block w-fit" data-testid="link-about-email">sabahussain81@gmail.com</a>
          </Row>
        </div>
      </Page>
    </>
  );
}
