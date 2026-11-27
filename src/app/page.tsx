import Link from "next/link";
import Image from "next/image";
import { GraduationCap, SlidersHorizontal, ListChecks, ShieldCheck, BookOpen, Compass } from "lucide-react";

const faqs = [
  ["How should I use these predictions?", "Use historical cutoffs to build a balanced shortlist. High, medium and low are rank-based indicators, not admission probabilities or guarantees. Seat availability, eligibility and cutoffs can change each year."],
  ["Which rank should I enter?", "Enter your JEE Main CRL rank. For JoSAA reserved seats, also enter your category rank when available. CSAB comparisons use CRL. Check the instructions and eligibility on the official counselling portals."],
  ["What is the difference between JoSAA and CSAB?", "JoSAA conducts the main seat-allocation process. CSAB special rounds fill remaining seats in participating NITs, IIITs and other GFTIs. This predictor currently matches NITs, IIITs and GFTIs; it does not predict IIT admission."],
  ["Can I save and export my choices?", "Yes. Star programs to build your choice list, add notes, reorder your preferences and export a text file or print to PDF. Saved choices stay in this browser on this device."],
  ["Where do rankings and placement figures come from?", "The app includes institutional NIRF reports with source links where available. Coverage and reporting years vary by institute. Median salaries describe reported past cohorts, not a promised future package."],
];
const fields = [
  ["computer-science", "Computer science", "Software, systems & computation"],
  ["electronics", "Electronics", "Circuits, signals & communication"],
  ["mechanical", "Mechanical", "Machines, materials & manufacturing"],
  ["civil", "Civil", "Infrastructure & the built world"],
  ["chemical", "Chemical", "Processes, energy & materials"],
];
export default function HomePage() {
  return (
    <div className="home">
      <section className="home-hero cp-container">
        <div className="hero-copy">
          <span className="eyebrow"><span className="eyebrow-line" /> A clearer path after JEE</span>
          <h1>Your rank.<br />Your possibilities.<br /><em>Your next chapter.</em></h1>
          <p>Find the colleges and branches within reach. Explore historical cutoffs, compare your options, and build a choice list that feels right for you.</p>
          <div className="hero-actions"><Link className="action-primary" href="/josaa">Find my colleges</Link><a className="action-secondary" href="#how-it-works">How it works</a></div>
          <div className="hero-note"><ShieldCheck size={18} /> Free to explore. Grounded in historical cutoffs.</div>
        </div>
        <div className="hero-visual">
          <Image src="/images/campus-horizon.webp" alt="Illustrative engineering campus with tree-lined paths and academic buildings" width={960} height={1024} priority sizes="(max-width: 760px) 100vw, 48vw" />
          <div className="hero-image-label">A little perspective for a big decision.</div>
          <div className="hero-float"><span className="float-icon"><GraduationCap size={27} /></span><div><strong>More than a closing rank.</strong><span>Find a place to grow.</span></div></div>
        </div>
      </section>
      <div className="trust-strip"><div className="cp-container"><span>Built for your choice-filling journey</span><span><GraduationCap size={19} /> NITs · IIITs · GFTIs</span><span><SlidersHorizontal size={18} /> Rank & quota filters</span><span><ListChecks size={19} /> Your own preference list</span></div></div>
      <section className="home-section cp-container" id="predictors">
        <div className="section-heading"><div><span className="eyebrow">Start with your counselling route</span><h2>Two routes. More possibilities.</h2></div><p>Choose the process you’re planning for.<br />We’ll help you explore the options.</p></div>
        <div className="route-grid">{[
          {route:"josaa", image:"josaa-campus", tag:"Main counselling", title:"JoSAA Predictor", text:"Explore matching NIT, IIIT and GFTI programs using your rank, category, gender and home-state quota.", detail:"CRL + optional category rank", button:"Explore JoSAA"},
          {route:"csab", image:"csab-campus", tag:"Special rounds", title:"CSAB Predictor", text:"Discover options in special-round cutoff data, with home-state and other-state comparisons.", detail:"CRL rank across categories", button:"Explore CSAB"},
        ].map(x=><article className="route-card" key={x.route}><div className="route-image"><Image src={`/images/${x.image}.webp`} alt={`Illustrative campus for the ${x.route.toUpperCase()} counselling route`} width={720} height={420} sizes="(max-width: 760px) 100vw, 50vw" /><span>{x.tag}</span></div><div className="route-content"><span className="route-detail">{x.detail}</span><h3>{x.title}</h3><p>{x.text}</p><Link className={x.route==="josaa"?"action-primary":"action-secondary"} href={`/${x.route}`}>{x.button}</Link></div></article>)}</div>
        <p className="section-footnote">Historical comparisons guide your shortlist. They don’t guarantee a seat. Always check official eligibility and allocation rules.</p>
      </section>
      <section className="how-section" id="how-it-works"><div className="cp-container home-section"><div className="section-heading"><div><span className="eyebrow">Less guesswork, more direction</span><h2>From rank to a real shortlist.</h2></div></div><div className="how-grid">{[
        [Compass,"Tell us where you stand","Enter your rank and eligibility details to see relevant historical matches."],
        [SlidersHorizontal,"Find what matters to you","Narrow by branch, institute, location, cutoff, NIRF rank or available placement data."],
        [ListChecks,"Make the list your own","Save programs, add notes and arrange your preferences. Export when you’re ready."],
      ].map(([Icon,title,text])=><article key={String(title)}><span className="how-icon">{typeof Icon!=="string" && <Icon size={25}/>}</span><h3>{String(title)}</h3><p>{String(text)}</p></article>)}</div></div></section>
      <section className="home-section cp-container"><div className="section-heading"><div><span className="eyebrow">Explore what you could build</span><h2>A branch is a beginning.</h2></div><p>Look beyond the label. Compare programs<br />with your interests and long-term plans.</p></div><div className="field-grid">{fields.map(([image,title,text])=><Link href="/josaa" className="field-card" key={image}><Image src={`/images/${image}.webp`} alt={text} width={420} height={420} sizes="(max-width: 600px) 70vw, (max-width: 1000px) 33vw, 20vw"/><h3>{title}</h3><p>{text}</p><span>Explore programs</span></Link>)}</div><p className="section-footnote">Images are AI-generated illustrations of campus life and fields of study, not photographs of specific institutes.</p></section>
      <section className="planning-section cp-container"><div className="planning-images"><Image src="/images/research-library.webp" alt="Illustrative university library with bright study spaces" width={560} height={640} sizes="(max-width: 760px) 50vw, 25vw"/><Image src="/images/student-future.webp" alt="Illustrative group of students walking along a campus path" width={560} height={640} sizes="(max-width: 760px) 50vw, 25vw"/></div><div className="planning-copy"><BookOpen size={29}/><span className="eyebrow">A decision with many dimensions</span><h2>Choose a future.<br />Not just a number.</h2><p>A closing rank is one part of the picture. Consider the course, location, costs and campus life. Use placement and ranking histories as context while you build your list.</p><Link className="action-primary" href="/josaa">Build my shortlist</Link></div></section>
      <section className="home-section cp-container faq-section"><div><span className="eyebrow">A few things to know</span><h2>Good questions.<br />Clear answers.</h2><p>For the final word on counselling, use the <a href="https://josaa.nic.in" target="_blank" rel="noreferrer">official JoSAA</a> and <a href="https://csab.nic.in" target="_blank" rel="noreferrer">CSAB</a> portals.</p></div><div>{faqs.map(([q,a])=><details key={q}><summary>{q}<span aria-hidden="true">+</span></summary><p>{a}</p></details>)}</div></section>
    </div>
  );
}
