import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown, ArrowRight, ArrowUpRight, Code2, Layers3, Workflow, LifeBuoy, Menu } from "lucide-react";
import SceneCanvas from "./SceneCanvas.jsx";
import "./App.css";

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    number: "01",
    icon: Code2,
    title: "Digital experiences",
    description: "Responsive business websites and landing pages designed to make your work clear, credible and easy to explore.",
    tags: ["Websites", "Landing pages", "Responsive design"],
  },
  {
    number: "02",
    icon: Layers3,
    title: "Business applications",
    description: "Practical web applications, admin dashboards and internal tools that bring everyday operations together.",
    tags: ["Web applications", "Dashboards", "Business tools"],
  },
  {
    number: "03",
    icon: Workflow,
    title: "Connected workflows",
    description: "Automations and integrations that reduce repetitive work and help information move between the tools you use.",
    tags: ["Automation", "Integrations", "Notifications"],
  },
  {
    number: "04",
    icon: LifeBuoy,
    title: "Ongoing support",
    description: "Website maintenance, updates and technical support to help your digital systems stay useful over time.",
    tags: ["Maintenance", "Improvements", "Support"],
  },
];

const chapters = [
  {
    index: "01 / THE IDEA",
    title: "Every business starts with a possibility.",
    copy: "We begin by understanding the problem, the people and the outcome. Technology should have a purpose before it has a feature list.",
    note: "CLARITY BEFORE CODE",
  },
  {
    index: "02 / THE SYSTEM",
    title: "Then the pieces find their connection.",
    copy: "Websites, applications and business tools work better when they are designed as part of one considered experience.",
    note: "DESIGNED TO WORK TOGETHER",
  },
  {
    index: "03 / THE MOMENTUM",
    title: "Less repetition. More room to move.",
    copy: "Thoughtful automation and useful integrations help teams spend less time moving information and more time moving forward.",
    note: "WORKFLOWS THAT KEEP MOVING",
  },
  {
    index: "04 / THE PARTNERSHIP",
    title: "Built around the way you work.",
    copy: "We deliver with a founder-led approach and bring in specialist support when a project needs it. Practical, focused and transparent.",
    note: "A HYBRID DELIVERY MODEL",
  },
];

function App() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return undefined;

    const ctx = gsap.context(() => {
      gsap.fromTo(".hero-copy > *", { y: 34, opacity: 0 }, {
        y: 0, opacity: 1, duration: 1, stagger: 0.13, ease: "power3.out", delay: 0.2,
      });
      gsap.utils.toArray(".reveal").forEach((element) => {
        gsap.fromTo(element, { y: 42, opacity: 0 }, {
          y: 0, opacity: 1, duration: 0.85, ease: "power3.out",
          scrollTrigger: { trigger: element, start: "top 84%", once: true },
        });
      });
      gsap.utils.toArray(".chapter-copy").forEach((element) => {
        gsap.fromTo(element, { y: 28, opacity: 0 }, {
          y: 0, opacity: 1, duration: 0.7, ease: "power2.out",
          scrollTrigger: { trigger: element, start: "top 76%", once: true },
        });
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Ivirral Technologies home">
          <img src="/ivirral-brand.svg" alt="" />
          <span className="brand-name">IVIRRAL <small>TECHNOLOGIES</small></span>
        </a>
        <nav className="desktop-nav" aria-label="Main navigation">
          <a href="#approach">Approach</a>
          <a href="#capabilities">Capabilities</a>
          <a href="#about">About</a>
        </nav>
        <a className="header-cta" href="#contact">Start a project <ArrowUpRight size={15} /></a>
        <a className="mobile-menu" href="#contact" aria-label="Go to contact"><Menu size={21} /></a>
      </header>

      <section className="hero" id="top">
        <div className="hero-grid" />
        <div className="hero-glow hero-glow-blue" />
        <div className="hero-glow hero-glow-orange" />
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-dot" /> INDEPENDENT TECHNOLOGY STUDIO</div>
          <h1>Technology that<br /><em>moves business</em><br />forward<span className="orange-dot">.</span></h1>
          <p className="hero-description">We turn ideas into useful digital experiences, connected systems and workflows that help businesses move with purpose.</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#approach">Explore our world <ArrowDown size={16} /></a>
            <a className="text-link" href="#capabilities">What we build <ArrowUpRight size={16} /></a>
          </div>
        </div>
        <div className="hero-mark" aria-hidden="true">
          <div className="mark-orbit orbit-one" />
          <div className="mark-orbit orbit-two" />
          <div className="mark-orbit orbit-three" />
          <div className="mark-core"><img src="/ivirral-brand.svg" alt="" /></div>
          <span className="mark-label mark-label-top">IDEAS / ENGINEERING</span>
          <span className="mark-label mark-label-bottom">CONNECTED BY DESIGN</span>
        </div>
        <div className="hero-meta">
          <span>DESIGNING WHAT'S NEXT</span>
          <span className="hero-scroll"><span /> SCROLL TO EXPLORE</span>
          <span>CHENNAI · INDIA</span>
        </div>
      </section>

      <section className="journey-section" id="approach">
        <div className="journey-sticky">
          <div className="journey-visual">
            <SceneCanvas />
            <div className="scene-caption"><span>IVT / DIGITAL ECOSYSTEM</span><span>01 — 04</span></div>
            <div className="scene-crosshair crosshair-a" />
            <div className="scene-crosshair crosshair-b" />
          </div>
          <div className="journey-content">
            <div className="section-kicker"><span /> A CONNECTED WAY FORWARD</div>
            <div className="chapter-list">
              {chapters.map((chapter) => (
                <article className="chapter-copy" key={chapter.index}>
                  <span className="chapter-index">{chapter.index}</span>
                  <h2>{chapter.title}</h2>
                  <p>{chapter.copy}</p>
                  <span className="chapter-note">{chapter.note}</span>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="capabilities section-pad" id="capabilities">
        <div className="section-heading reveal">
          <div>
            <div className="section-kicker"><span /> WHAT WE CREATE</div>
            <h2>Technology with<br /><em>a job to do.</em></h2>
          </div>
          <p>Focused services for businesses that need a dependable digital foundation, better tools or smarter ways of working.</p>
        </div>
        <div className="service-grid">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <article className="service-card reveal" key={service.number}>
                <div className="service-top"><span>{service.number}</span><Icon size={22} strokeWidth={1.5} /></div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <div className="service-tags">{service.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
                <div className="service-line" />
              </article>
            );
          })}
        </div>
      </section>

      <section className="statement-section" id="about">
        <div className="statement-orbit" aria-hidden="true" />
        <div className="statement-content reveal">
          <div className="section-kicker"><span /> THE IVIRRAL APPROACH</div>
          <p>Good technology doesn't add noise.<br /><em>It creates momentum.</em></p>
          <div className="statement-bottom">
            <span>FOUNDER-LED · SPECIALIST-READY · BUILT WITH PURPOSE</span>
            <span>EST. 2026</span>
          </div>
        </div>
      </section>

      <section className="contact-section section-pad" id="contact">
        <div className="contact-panel reveal">
          <div className="contact-orb" aria-hidden="true" />
          <div className="section-kicker"><span /> HAVE SOMETHING IN MIND?</div>
          <h2>Let's make your<br /><em>next move</em> matter.</h2>
          <p>Tell us what you're trying to build. We'll start with the problem and work towards the right solution.</p>
          <a className="button button-primary" href="mailto:ivirraltechnologies@gmail.com?subject=Project%20enquiry%20-%20Ivirral%20Technologies">
            Start a conversation <ArrowRight size={17} />
          </a>
          <span className="contact-email">ivirraltechnologies@gmail.com</span>
        </div>
      </section>

      <footer className="site-footer">
        <a className="brand footer-brand" href="#top">
          <img src="/ivirral-brand.svg" alt="" />
          <span className="brand-name">IVIRRAL <small>TECHNOLOGIES</small></span>
        </a>
        <span>Technology that moves business forward.</span>
        <span>© {new Date().getFullYear()} Ivirral Technologies</span>
        <a href="#top" className="back-top">BACK TO TOP ↑</a>
      </footer>
    </main>
  );
}

export default App;