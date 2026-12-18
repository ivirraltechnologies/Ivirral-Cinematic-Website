import { useEffect, useState } from "react";
import { ArrowDownRight, ArrowUpRight, Menu, X } from "lucide-react";
import SceneCanvas from "./SceneCanvas.jsx";
import "./App.css";

const chapters = [
  { id: "01", eyebrow: "THE FIRST SPARK", title: <>Every great thing<br /><em>starts somewhere.</em></>, copy: "A thought. A challenge. A possibility waiting to take shape.", side: "IDEA / ORIGIN" },
  { id: "02", eyebrow: "DIGITAL EXPERIENCES", title: <>Make an impression<br /><em>that moves people.</em></>, copy: "Business websites and digital experiences with clarity, character and a clear purpose.", side: "EXPERIENCE / WEB" },
  { id: "03", eyebrow: "APPLICATIONS & SYSTEMS", title: <>Turn complexity<br /><em>into momentum.</em></>, copy: "Useful applications, dashboards and connected workflows built around the way businesses actually work.", side: "PRODUCT / SYSTEM" },
  { id: "04", eyebrow: "CONNECTED OPERATIONS", title: <>Bring every part<br /><em>into alignment.</em></>, copy: "Integrations and automation that help information move and repetitive work become simpler.", side: "INTEGRATION / FLOW" },
  { id: "05", eyebrow: "IVIRRAL TECHNOLOGIES", title: <>Build what comes<br /><em>next.</em></>, copy: "An independent technology company bringing thoughtful design and practical engineering together.", side: "IDEAS / ENGINEERING / EVOLUTION" }
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeChapter, setActiveChapter] = useState(0);

  useEffect(() => {
    const sections = [...document.querySelectorAll("[data-chapter]")];
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActiveChapter(Number(entry.target.dataset.chapter));
      });
    }, { threshold: 0.55 });
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <main className="experience" id="top">
      <SceneCanvas />
      <div className="world-grain" aria-hidden="true" />
      <header className="topbar">
        <a className="brand" href="#top" aria-label="Ivirral Technologies home">
          <img src="/ivirral-brand.svg" alt="" />
          <span>IVIRRAL<small>TECHNOLOGIES</small></span>
        </a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? <X /> : <Menu />}</button>
        <nav className={menuOpen ? "navigation navigation-open" : "navigation"}>
          <a href="#chapter-1" onClick={() => setMenuOpen(false)}>The journey</a>
          <a href="#chapter-2" onClick={() => setMenuOpen(false)}>What we create</a>
          <a href="#chapter-4" onClick={() => setMenuOpen(false)}>Our approach</a>
          <a className="nav-cta" href="#contact" onClick={() => setMenuOpen(false)}>Start a project <ArrowUpRight size={14} /></a>
        </nav>
      </header>

      <div className="progress-rail" aria-hidden="true">
        <span className="progress-line" />
        {chapters.map((chapter, index) => <a key={chapter.id} href={index === 4 ? "#contact" : "#chapter-" + (index + 1)} className={activeChapter === index ? "progress-dot current" : "progress-dot"} aria-label={"Go to chapter " + chapter.id} />)}
      </div>

      <section className="chapter hero" id="chapter-1" data-chapter="0">
        <div className="chapter-copy hero-copy">
          <span className="eyebrow"><i /> AN IMMERSIVE TECHNOLOGY EXPERIENCE</span>
          <h1>Ideas become<br /><em>something more.</em></h1>
          <p>We shape ambitious ideas into digital experiences, useful applications and connected systems.</p>
          <a className="explore-link" href="#chapter-2">ENTER THE EXPERIENCE <ArrowDownRight size={17} /></a>
        </div>
        <div className="hero-index"><span>IVT / 001</span><span>SCROLL TO MOVE THROUGH THE WORLD</span></div>
        <div className="chapter-number">01 <i /> 05</div>
      </section>

      {chapters.slice(1).map((chapter, index) => (
        <section className={"chapter chapter-" + (index + 2)} id={"chapter-" + (index + 2)} data-chapter={index + 1} key={chapter.id}>
          <div className={"chapter-copy " + (index % 2 ? "copy-right" : "copy-left")}>
            <span className="eyebrow"><i /> {chapter.eyebrow}</span>
            <h2>{chapter.title}</h2>
            <p>{chapter.copy}</p>
            {index === 3 && <a className="explore-link" href="#contact">LET'S BUILD SOMETHING <ArrowUpRight size={17} /></a>}
          </div>
          <div className="chapter-side">{chapter.side}</div>
          <div className="chapter-number">{chapter.id} <i /> 05</div>
        </section>
      ))}

      <section className="contact" id="contact">
        <div className="contact-inner">
          <span className="eyebrow"><i /> THE NEXT MOVE STARTS HERE</span>
          <h2>Have an idea?<br /><em>Let's give it form.</em></h2>
          <p>Tell us what you want to make possible. We'll help shape a practical way forward.</p>
          <a className="contact-link" href="mailto:ivirraltechnologies@gmail.com?subject=Project%20enquiry%20%E2%80%94%20Ivirral%20Technologies">START A CONVERSATION <ArrowUpRight size={17} /></a>
        </div>
        <footer><a className="brand footer-brand" href="#top"><img src="/ivirral-brand.svg" alt="" /><span>IVIRRAL<small>TECHNOLOGIES</small></span></a><span>TECHNOLOGY THAT MOVES BUSINESS FORWARD.</span><span>© IVIRRAL TECHNOLOGIES</span></footer>
      </section>
    </main>
  );
}

export default App;
