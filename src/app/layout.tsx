import type { Metadata } from "next";
import Link from "next/link";
import { GraduationCap, Code2, Coffee } from "lucide-react";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://jee.qzz.io"),
  title: { default: "College Predictor | Find your next chapter", template: "%s | College Predictor" },
  description: "Explore NIT, IIIT and GFTI options using historical JoSAA and CSAB cutoffs. Compare programs and build your own college preference list.",
  openGraph: { title: "Your rank. Your possibilities. Your next chapter.", description: "Explore historical cutoffs and build a college shortlist with College Predictor.", type: "website", locale: "en_IN", images: [{ url: "/images/campus-horizon.webp", width: 960, height: 1024, alt: "Illustrative university campus" }] },
  verification: { google: "R5PJn_182iIxsSeM_O-qIsleuMBcGwdXndYQygreSxI" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en" className="light"><body>
    <a className="skip-link" href="#main-content">Skip to content</a>
    <nav className="cp-navbar" aria-label="Main navigation"><div className="cp-nav-container cp-container">
      <Link href="/" className="brand" aria-label="College Predictor home"><span className="brand-mark"><GraduationCap size={25} /></span><span>college<span className="brand-accent">predictor</span><small>YOUR NEXT CHAPTER</small></span></Link>
      <div className="cp-nav-links"><Link href="/josaa" className="cp-nav-link">JoSAA</Link><Link href="/csab" className="cp-nav-link">CSAB</Link><Link href="/#how-it-works" className="cp-nav-link nav-guide">How it works</Link><Link href="/josaa" className="nav-cta">Find my colleges</Link></div>
    </div></nav>
    <main id="main-content" className="cp-pt-navbar">{children}</main>
    <footer className="site-footer"><div className="cp-container"><div className="footer-top"><div><Link href="/" className="brand"><span className="brand-mark"><GraduationCap size={25}/></span><span>college<span className="brand-accent">predictor</span></span></Link><p>A little clarity for your next big step.</p></div><div className="footer-links"><a href="https://josaa.nic.in" target="_blank" rel="noreferrer">Official JoSAA</a><a href="https://csab.nic.in" target="_blank" rel="noreferrer">Official CSAB</a><a href="https://github.com/creatifying/college-predictor" target="_blank" rel="noreferrer"><Code2 size={16}/> Source code</a><a href="https://buymeacoffee.com/creatifying" target="_blank" rel="noreferrer"><Coffee size={16}/> Support the project</a></div></div><div className="footer-bottom"><p>Independent planning tool. Historical cutoffs and chance bands are guidance, not admission guarantees. Verify eligibility, seat availability and choice-filling rules on the official portals before locking choices.</p><span>© {new Date().getFullYear()} College Predictor</span></div></div></footer>
  </body></html>;
}
