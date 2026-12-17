import { useEffect, useMemo, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowDown, ArrowRight, ArrowUpRight, Check, ChevronDown, Code2,
  Layers3, Workflow, LifeBuoy, Menu, Monitor, Smartphone, Database,
  ShieldCheck, Gauge, Sparkles, Send, Plus, Minus
} from "lucide-react";
import SceneCanvas from "./SceneCanvas.jsx";
import "./App.css";

gsap.registerPlugin(ScrollTrigger);

const chapters = [
  {
    index: "01", label: "THE BEGINNING", title: "A better way to move an idea forward.",
    copy: "Every useful digital product starts with a real-world need. We listen first, understand the way your business works, and shape a practical direction before writing code.",
    detail: "From a first website to a connected business system, the goal is the same: make technology useful, understandable and ready to grow.",
    visual: "A possibility becomes a plan."
  },
  {
    index: "02", label: "THE DIGITAL FOUNDATION", title: "Give your business a place in the digital world.",
    copy: "A clear, well-crafted website is more than an online brochure. It helps people understand what you do, explore your services and take the next step with confidence.",
    detail: "We create responsive business websites and focused landing pages with thoughtful structure, clear messaging, enquiry journeys and maintainable front-end code.",
    visual: "A first impression, built with purpose."
  },
  {
    index: "03", label: "THE CONNECTED SYSTEM", title: "Bring the moving parts together.",
    copy: "As a business grows, information can become scattered across messages, spreadsheets and disconnected tools. The right application can bring essential work into one place.",
    detail: "We build web applications, admin dashboards and internal tools around real workflows — with the screens, roles, data views and features the project actually needs.",
    visual: "Separate tasks. One considered system."
  },
  {
    index: "04", label: "THE MOMENTUM", title: "Let routine work move by itself.",
    copy: "Repetitive steps consume attention. Thoughtful automation can connect the tools a business already uses and move information between them more consistently.",
    detail: "We can plan and implement workflow automations, form-to-sheet flows, notifications and practical integrations, subject to the access and APIs available in each service.",
    visual: "Less manual hand-off. More room to focus."
  },
];

const services = [
  { id:"01", icon:Monitor, title:"Business websites", intro:"A clear, credible digital home for your business.", detail:"We plan page structure, shape the content journey and build responsive websites that explain your offer and make it easy for visitors to enquire.", outputs:["Corporate and service websites","Landing pages and campaign pages","Responsive layouts","Contact and enquiry journeys","Basic on-page SEO foundations"] },
  { id:"02", icon:Layers3, title:"Web applications", intro:"Purpose-built tools for the way your team works.", detail:"When an off-the-shelf tool does not fit, a focused web application can organise information and make daily operations easier to manage.", outputs:["Custom business web apps","Admin dashboards","Data entry and management screens","Role-based interfaces where required","Reports and operational views"] },
  { id:"03", icon:Workflow, title:"Automation & integrations", intro:"Connect steps, tools and information.", detail:"We identify repetitive hand-offs and design practical flows between supported services, helping reduce manual copying and missed follow-ups.", outputs:["Form and spreadsheet workflows","Email notifications","API and service integrations","Status and task automation","Workflow documentation"] },
  { id:"04", icon:LifeBuoy, title:"Maintenance & support", intro:"Keep your digital tools useful after launch.", detail:"A website or application needs care as content, dependencies and business needs change. Support can be arranged around the scope agreed for each project.", outputs:["Content and small UI updates","Dependency and compatibility updates","Bug investigation and fixes","Backups and maintenance planning","Ongoing improvement support"] },
];

const process = [
  ["01","Discover","We discuss your goals, users, current process and constraints. We clarify what success should look like before deciding what to build."],
  ["02","Define","We turn the discussion into a practical scope: key screens, features, integrations, priorities, timeline and delivery expectations."],
  ["03","Design & build","We shape the experience and implement it in clear stages, sharing progress and resolving questions as the product takes form."],
  ["04","Review & launch","We review the agreed functionality, prepare the release and support the handover. Launch timing depends on approvals, content and external services."],
  ["05","Support & improve","After delivery, we can continue with maintenance, fixes and planned improvements under an agreed support arrangement."],
];

const faqs = [
  ["What kind of projects can Ivirral take on?","Our current focus is business websites, landing pages, web applications, admin dashboards, workflow automation, integrations and website maintenance. We assess each request against its scope and delivery needs."],
  ["Can you handle a project from start to finish?","We can manage discovery, scope definition, design, development, review and handover for suitable projects. Specialist support can be brought in when a project needs skills or capacity beyond the core delivery setup."],
  ["Do you work with existing websites and systems?","Yes. We can discuss improvements, new features, integrations and maintenance for existing systems after reviewing their technology, access and current condition."],
  ["How much does a project cost?","Cost depends on scope, complexity, integrations, content and timeline. Share an initial brief and we can discuss a suitable scope and quotation. Any budget ranges are discussion inputs, not fixed price promises."],
  ["How long does delivery take?","A focused landing page may take less time than a multi-role application or an integration-heavy workflow. We estimate timing after understanding requirements and dependencies."],
  ["Do you provide ongoing maintenance?","Yes, maintenance and technical support can be arranged with an agreed scope, response expectations and fee. The exact coverage is defined before work begins."],
  ["Are the interactive examples on this website client projects?","No. Any interface examples or visual demonstrations on this website are illustrative concepts created to explain the kinds of solutions we can build. They are not presented as completed client case studies."],
];

function App() {
  const [openFaq, setOpenFaq] = useState(0);
  const [projectType, setProjectType] = useState("Business website");
  const [budget, setBudget] = useState("Open to discussion");
  const [timeline, setTimeline] = useState("Let's discuss");
  const [features, setFeatures] = useState(["Responsive design","Contact / enquiry form"]);
  const [details, setDetails] = useState("");

  const brief = useMemo(() => [
    "Hello Ivirral Technologies,",
    "",
    "I'd like to discuss a project.",
    "Project type: " + projectType,
    "Indicative budget: " + budget,
    "Preferred timeline: " + timeline,
    "Features: " + (features.length ? features.join(", ") : "To be discussed"),
    "",
    "Project details:",
    details || "I would like to discuss my requirements.",
  ].join("\n"), [projectType, budget, timeline, features, details]);

  const mailto = "mailto:ivirraltechnologies@gmail.com?subject=" +
    encodeURIComponent("New project enquiry - Ivirral Technologies") +
    "&body=" + encodeURIComponent(brief);

  const toggleFeature = (feature) => {
    setFeatures((current) => current.includes(feature)
      ? current.filter((item) => item !== feature)
      : [...current, feature]);
  };

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return undefined;
    const ctx = gsap.context(() => {
      gsap.fromTo(".hero-copy > *", { y: 42, opacity: 0 }, {
        y: 0, opacity: 1, duration: 1.15, stagger: 0.14, ease: "power3.out", delay: 0.25,
      });
      gsap.utils.toArray(".reveal").forEach((element) => {
        gsap.fromTo(element, { y: 48, opacity: 0 }, {
          y: 0, opacity: 1, duration: 0.9, ease: "power3.out",
          scrollTrigger: { trigger: element, start: "top 86%", once: true },
        });
      });
      const chapterPanels = gsap.utils.toArray(".chapter-copy");
      gsap.set(chapterPanels, { autoAlpha: 0, y: 28 });
      gsap.set(chapterPanels[0], { autoAlpha: 1, y: 0 });
      const storyTimeline = gsap.timeline({
        scrollTrigger: {
          trigger: ".journey-section",
          start: "top top",
          end: "bottom bottom",
          scrub: 1.1,
        },
      });
      chapterPanels.forEach((panel, index) => {
        if (index === 0) return;
        storyTimeline
          .to(chapterPanels[index - 1], { autoAlpha: 0, y: -24, duration: 0.8, ease: "none" }, index * 0.75)
          .fromTo(panel, { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.8, ease: "none" }, index * 0.75);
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
          <a href="#story">Our story</a><a href="#capabilities">What we do</a>
          <a href="#process">How we work</a><a href="#faq">FAQ</a>
        </nav>
        <a className="header-cta" href="#project">Build a project brief <ArrowUpRight size={15} /></a>
        <a className="mobile-menu" href="#project" aria-label="Go to project brief"><Menu size={21} /></a>
      </header>

      <section className="hero" id="top">
        <div className="hero-grid" />
        <div className="hero-glow hero-glow-blue" /><div className="hero-glow hero-glow-orange" />
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-dot" /> AN INDEPENDENT TECHNOLOGY COMPANY</div>
          <h1>Technology that<br /><em>moves business</em><br />forward<span className="orange-dot">.</span></h1>
          <p className="hero-description">We design and build digital experiences, business applications and connected workflows — turning practical ideas into technology people can use.</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#story">Enter the Ivirral story <ArrowDown size={16} /></a>
            <a className="text-link" href="#capabilities">Explore our capabilities <ArrowUpRight size={16} /></a>
          </div>
        </div>
        <div className="hero-mark" aria-hidden="true">
          <div className="mark-orbit orbit-one" /><div className="mark-orbit orbit-two" /><div className="mark-orbit orbit-three" />
          <div className="mark-core"><img src="/ivirral-brand.svg" alt="" /></div>
          <span className="mark-label mark-label-top">IDEAS / ENGINEERING</span>
          <span className="mark-label mark-label-bottom">CONNECTED BY DESIGN</span>
        </div>
        <div className="hero-meta"><span>DESIGNING WHAT'S NEXT</span><span className="hero-scroll"><span /> SCROLL TO BEGIN</span><span>INDIA · WORKING REMOTELY</span></div>
      </section>

      <section className="intro-section section-pad" id="story">
        <div className="intro-top reveal">
          <div className="section-kicker"><span /> THE IVIRRAL STORY / 2026</div>
          <div className="intro-title"><h2>Technology should make<br /><em>the next step clearer.</em></h2><p>Ivirral Technologies began in November 2026 with a simple ambition: make useful technology more accessible to businesses that are ready to improve how they work.</p></div>
        </div>
        <div className="intro-bottom">
          <div className="intro-visual reveal"><div className="intro-orbit orbit-a" /><div className="intro-orbit orbit-b" /><div className="intro-logo"><img src="/ivirral-brand.svg" alt="Ivirral Technologies logo" /></div><span className="visual-coordinate">IVT / 001 — THE FIRST PRINCIPLE</span></div>
          <div className="intro-copy reveal">
            <span className="micro-label">WHO WE ARE</span>
            <h3>A focused technology partner for practical progress.</h3>
            <p>We are a founder-led technology company with a hybrid delivery approach. The core work is led directly, while specialist support can be brought in when a project's requirements call for it.</p>
            <p>That means keeping communication direct, understanding the reason behind each feature and choosing a solution that fits the actual need — not building complexity for its own sake.</p>
            <div className="principle-list"><span><Check size={15}/> Clear scope before development</span><span><Check size={15}/> Practical engineering decisions</span><span><Check size={15}/> Transparent project communication</span></div>
          </div>
        </div>
      </section>

      <section className="journey-section" id="journey">
        <div className="journey-sticky">
          <div className="journey-visual"><SceneCanvas /><div className="scene-caption"><span>IVT / A DIGITAL JOURNEY</span><span>SCROLL TO TRANSFORM</span></div><div className="scene-crosshair crosshair-a" /><div className="scene-crosshair crosshair-b" /></div>
          <div className="journey-content">
            <div className="section-kicker"><span /> FROM AN IDEA TO A WORKING SYSTEM</div>
            <div className="chapter-list">
              {chapters.map((chapter) => <article className="chapter-copy" key={chapter.index}>
                <span className="chapter-index">{chapter.index} / {chapter.label}</span><h2>{chapter.title}</h2>
                <p>{chapter.copy}</p><p className="chapter-detail">{chapter.detail}</p><span className="chapter-note">{chapter.visual}</span>
              </article>)}
            </div>
          </div>
        </div>
      </section>

      <section className="capabilities section-pad" id="capabilities">
        <div className="section-heading reveal"><div><div className="section-kicker"><span /> WHAT WE CAN BUILD</div><h2>Four ways to make<br /><em>work work better.</em></h2></div><p>Our services cover the digital foundations, custom tools and connected processes that help businesses present themselves and operate more effectively.</p></div>
        <div className="service-grid">
          {services.map((service) => { const Icon = service.icon; return <article className="service-card reveal" key={service.id}>
            <div className="service-top"><span>{service.id} / CAPABILITY</span><Icon size={25} strokeWidth={1.45}/></div>
            <h3>{service.title}</h3><h4>{service.intro}</h4><p>{service.detail}</p>
            <div className="service-output-label">POSSIBLE DELIVERABLES</div><ul>{service.outputs.map((output) => <li key={output}>{output}</li>)}</ul>
            <div className="service-line" />
          </article>; })}
        </div>
        <div className="capability-note reveal"><Sparkles size={17}/><p>Every project is scoped individually. Features, integrations, delivery timelines and support are confirmed after we understand the requirements and dependencies.</p></div>
      </section>

      <section className="ecosystem-section section-pad">
        <div className="section-heading reveal"><div><div className="section-kicker"><span /> THE BIGGER PICTURE</div><h2>One experience.<br /><em>Connected parts.</em></h2></div><p>A business website, its enquiry journey and the systems behind it do not have to live as disconnected pieces. We can plan them as parts of one coherent solution.</p></div>
        <div className="ecosystem-map reveal">
          <div className="eco-center"><img src="/ivirral-brand.svg" alt="Ivirral" /><strong>YOUR BUSINESS</strong><span>One connected digital experience</span></div>
          <div className="eco-node eco-one"><Monitor/><strong>Website</strong><small>Discover & enquire</small></div>
          <div className="eco-node eco-two"><Layers3/><strong>Application</strong><small>Manage & operate</small></div>
          <div className="eco-node eco-three"><Database/><strong>Information</strong><small>Organise & understand</small></div>
          <div className="eco-node eco-four"><Workflow/><strong>Automation</strong><small>Connect & notify</small></div>
          <svg className="eco-lines" viewBox="0 0 900 520" preserveAspectRatio="none" aria-hidden="true"><path d="M450 260 L180 115 M450 260 L720 115 M450 260 L180 405 M450 260 L720 405"/></svg>
        </div>
        <p className="illustrative-note">Concept illustration — each system is designed around the individual project's needs.</p>
      </section>

      <section className="process-section section-pad" id="process">
        <div className="section-heading reveal"><div><div className="section-kicker"><span /> HOW WE WORK</div><h2>Clear steps.<br /><em>Thoughtful delivery.</em></h2></div><p>Good delivery is not only about code. It is about shared expectations, visible progress and a sensible path from first conversation to handover.</p></div>
        <div className="process-track">{process.map(([number,title,copy]) => <article className="process-step reveal" key={number}><span className="process-number">{number}</span><div className="process-marker"><i/></div><div><h3>{title}</h3><p>{copy}</p></div></article>)}</div>
      </section>

      <section className="delivery-section section-pad">
        <div className="delivery-copy reveal"><div className="section-kicker"><span /> THE DELIVERY MODEL</div><h2>Direct collaboration.<br /><em>Flexible capability.</em></h2><p>Ivirral follows a founder-led, hybrid delivery model. You work directly with the person leading the project, with specialist collaborators considered when the scope requires additional expertise or capacity.</p><p>We keep the project transparent: what is included, what depends on third parties, what is ready for review and what remains to be done.</p></div>
        <div className="delivery-cards"><article className="delivery-card reveal"><div className="delivery-icon"><Code2/></div><span>CORE DELIVERY</span><h3>Direct ownership</h3><p>Clear communication, technical decisions and day-to-day progress led closely by the project owner.</p></article><article className="delivery-card reveal"><div className="delivery-icon orange"><Layers3/></div><span>WHEN NEEDED</span><h3>Specialist support</h3><p>Additional skills or delivery capacity can be coordinated for requirements outside the core scope.</p></article></div>
      </section>

      <section className="standards-section section-pad">
        <div className="section-heading reveal"><div><div className="section-kicker"><span /> OUR WORKING PRINCIPLES</div><h2>Built with care.<br /><em>Delivered with clarity.</em></h2></div><p>We aim for dependable foundations and honest communication. Standards are applied to the agreed project scope, not claimed as blanket certifications.</p></div>
        <div className="standards-grid">
          <article className="standard-item reveal"><ShieldCheck/><h3>Maintainable foundations</h3><p>Readable structure and sensible implementation choices that make future changes easier.</p></article>
          <article className="standard-item reveal"><Smartphone/><h3>Responsive by design</h3><p>Layouts and interactions considered across desktop, tablet and mobile screen sizes.</p></article>
          <article className="standard-item reveal"><Gauge/><h3>Performance awareness</h3><p>Attention to asset size, loading behaviour and animation choices that respect the device.</p></article>
          <article className="standard-item reveal"><Check/><h3>Scope-led quality checks</h3><p>Review of the agreed journeys and functionality before a project handover.</p></article>
        </div>
      </section>

      <section className="faq-section section-pad" id="faq">
        <div className="faq-heading reveal"><div className="section-kicker"><span /> GOOD QUESTIONS, CLEAR ANSWERS</div><h2>Before we<br /><em>get started.</em></h2><p>A few useful details about the way we work and the kinds of projects we take on.</p></div>
        <div className="faq-list">{faqs.map(([question,answer],index) => <article className={openFaq===index ? "faq-item is-open" : "faq-item"} key={question}>
          <button type="button" onClick={() => setOpenFaq(openFaq===index ? -1 : index)} aria-expanded={openFaq===index}><span>{question}</span>{openFaq===index ? <Minus size={17}/> : <Plus size={17}/>}</button>
          <div className="faq-answer"><p>{answer}</p></div>
        </article>)}</div>
      </section>

      <section className="project-section section-pad" id="project">
        <div className="project-intro reveal"><div className="section-kicker"><span /> YOUR IDEA, IN THE MAKING</div><h2>Let's give your next<br /><em>idea a direction.</em></h2><p>Tell us a little about what you have in mind. Shape a starting brief below — it will open an email draft with your selections so you can review and send it to our team.</p><div className="project-assurance"><Check size={15}/> Nothing is submitted automatically from this page.</div></div>
        <div className="brief-panel reveal">
          <div className="brief-heading"><span>PROJECT STARTER / IVT</span><span>01 — 04</span></div>
          <label>WHAT WOULD YOU LIKE TO BUILD?<select value={projectType} onChange={(event)=>setProjectType(event.target.value)}><option>Business website</option><option>Landing page</option><option>Web application</option><option>Admin dashboard</option><option>Booking / enquiry system</option><option>Workflow automation / integration</option><option>Website maintenance / support</option><option>Not sure yet</option></select></label>
          <div className="brief-row"><label>INDICATIVE BUDGET<select value={budget} onChange={(event)=>setBudget(event.target.value)}><option>Open to discussion</option><option>Below ₹10,000</option><option>₹10,000 – ₹25,000</option><option>₹25,000 – ₹50,000</option><option>₹50,000 – ₹1 lakh</option><option>₹1 lakh+</option></select></label><label>PREFERRED TIMELINE<select value={timeline} onChange={(event)=>setTimeline(event.target.value)}><option>Let's discuss</option><option>Within 2 weeks</option><option>Within 1 month</option><option>1–3 months</option><option>3+ months</option><option>Flexible</option></select></label></div>
          <fieldset><legend>FEATURES YOU MAY NEED</legend><div className="feature-options">{["Responsive design","Contact / enquiry form","Admin dashboard","User login","Online booking","Online payments","Reports & analytics","Email notifications","WhatsApp integration","Google Sheets integration","Workflow automation","Ongoing maintenance"].map((feature)=><label className={features.includes(feature)?"feature-option selected":"feature-option"} key={feature}><input type="checkbox" checked={features.includes(feature)} onChange={()=>toggleFeature(feature)}/><span>{features.includes(feature)?<Check size={13}/>:<Plus size={13}/>}</span>{feature}</label>)}</div></fieldset>
          <label>ANYTHING ELSE WE SHOULD KNOW?<textarea value={details} onChange={(event)=>setDetails(event.target.value)} rows="4" placeholder="Tell us about the challenge, your users or the outcome you're looking for..."/></label>
          <a className="button button-primary brief-submit" href={mailto}>Review & send enquiry <Send size={16}/></a>
          <p className="brief-footnote">Your email app will open with this brief filled in. You can edit it before sending.</p>
        </div>
      </section>

      <section className="finale-section">
        <div className="finale-rings" aria-hidden="true"/><div className="finale-content reveal"><img src="/ivirral-brand.svg" alt="Ivirral Technologies" /><div className="section-kicker"><span/> THE NEXT CHAPTER STARTS WITH A CONVERSATION</div><h2>Make technology<br /><em>move with you.</em></h2><a className="button button-primary" href="#project">Start your project <ArrowUpRight size={17}/></a></div>
      </section>

      <footer className="site-footer"><a className="brand footer-brand" href="#top"><img src="/ivirral-brand.svg" alt=""/><span className="brand-name">IVIRRAL <small>TECHNOLOGIES</small></span></a><span>Technology that moves business forward.</span><a href="mailto:ivirraltechnologies@gmail.com">ivirraltechnologies@gmail.com</a><span>© {new Date().getFullYear()} Ivirral Technologies</span><a href="#top" className="back-top">BACK TO BEGINNING ↑</a></footer>
    </main>
  );
}

export default App;