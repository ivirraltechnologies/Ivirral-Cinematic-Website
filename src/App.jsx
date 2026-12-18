import { useEffect, useMemo, useState } from "react";
import { ArrowDown, ArrowRight, ArrowUpRight, AudioLines, Check, ChevronRight, Code2, Layers3, Menu, Monitor, Orbit, Play, Sparkles, Workflow, X } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SceneCanvas from "./SceneCanvas.jsx";
import "./App.css";

gsap.registerPlugin(ScrollTrigger);

const capabilities = [
  { id:"01", name:"Digital experiences", tag:"WEB / BRAND", icon:Monitor, title:"Make your first impression impossible to ignore.", body:"Purposeful websites and digital experiences that make your business easier to understand, trust and contact.", points:["Business and corporate websites","Landing pages and campaign experiences","Responsive design systems","Enquiry and conversion journeys"] },
  { id:"02", name:"Intelligent applications", tag:"PRODUCT / SYSTEMS", icon:Layers3, title:"Give complex work a clearer place to happen.", body:"Custom web applications and dashboards shaped around the real tasks, people and information inside your business.", points:["Custom web applications","Admin and operational dashboards","Data management interfaces","Role-based workflows"] },
  { id:"03", name:"Connected operations", tag:"AUTOMATION / API", icon:Workflow, title:"Let information move without friction.", body:"Practical integrations and automations that connect existing tools, reduce repetitive hand-offs and make processes easier to follow.", points:["Workflow automation","Form and notification flows","API and third-party integrations","Process visibility"] },
  { id:"04", name:"Ongoing evolution", tag:"CARE / IMPROVEMENT", icon:Orbit, title:"Keep the digital foundation moving forward.", body:"Ongoing technical care, improvements and support arranged around the scope and needs of each delivered solution.", points:["Maintenance and updates","Bug investigation and fixes","Performance improvements","Planned enhancements"] },
];

const steps = [
  ["01","Understand","Start with the business, the people and the problem worth solving."],
  ["02","Shape","Turn the opportunity into a clear experience, scope and delivery plan."],
  ["03","Create","Design, engineer and connect the pieces in visible, reviewable stages."],
  ["04","Evolve","Launch with care, learn from use and improve with purpose."],
];

function App() {
  const [active, setActive] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [project, setProject] = useState("Digital experience");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const selected = capabilities[active];
  const mailto = useMemo(() => "mailto:ivirraltechnologies@gmail.com?subject=" + encodeURIComponent("Project conversation — Ivirral Technologies") + "&body=" + encodeURIComponent("Hello Ivirral Technologies,\n\nI'd like to discuss: " + project + "\n\nProject context:\n" + (message || "I'd like to explore the possibilities.") ), [project,message]);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(".hero-copy > *", {y:36,opacity:0}, {y:0,opacity:1,duration:1.1,stagger:.12,ease:"power3.out",delay:.2});
      gsap.utils.toArray(".reveal").forEach((el) => gsap.fromTo(el,{y:42,opacity:0},{y:0,opacity:1,duration:.85,ease:"power3.out",scrollTrigger:{trigger:el,start:"top 84%",once:true}}));
      gsap.to(".hero-orbit-label",{rotate:360,duration:42,repeat:-1,ease:"none"});
      gsap.to(".horizon-line",{scaleX:1,transformOrigin:"left",duration:1.4,ease:"power3.inOut",scrollTrigger:{trigger:".manifesto",start:"top 78%"}});
    });
    return () => ctx.revert();
  }, []);

  const sendBrief = () => { setSubmitted(true); window.location.href = mailto; };

  return <main className="experience" id="top">
    <header className="topbar">
      <a className="brand-lockup" href="#top" aria-label="Ivirral Technologies home"><img src="/ivirral-brand.svg" alt="" /><span>IVIRRAL<small>TECHNOLOGIES</small></span></a>
      <nav className={menuOpen ? "main-nav nav-open" : "main-nav"} aria-label="Main navigation">
        <a href="#vision" onClick={()=>setMenuOpen(false)}>The vision</a><a href="#capabilities" onClick={()=>setMenuOpen(false)}>Capabilities</a><a href="#method" onClick={()=>setMenuOpen(false)}>Approach</a>
        <a className="nav-contact" href="#contact" onClick={()=>setMenuOpen(false)}>Start a conversation <ArrowUpRight size={14}/></a>
      </nav>
      <button className="menu-toggle" onClick={()=>setMenuOpen(!menuOpen)} aria-label={menuOpen?"Close menu":"Open menu"}>{menuOpen?<X/>:<Menu/>}</button>
    </header>

    <section className="hero-stage">
      <SceneCanvas />
      <div className="hero-vignette"/>
      <div className="hero-copy">
        <div className="eyebrow"><span className="eyebrow-mark"/> AN INDEPENDENT TECHNOLOGY COMPANY <span className="eyebrow-rule"/></div>
        <h1>Ideas deserve<br/>a <em>new dimension.</em></h1>
        <p>We turn business ambitions into considered digital experiences, intelligent applications and connected systems.</p>
        <div className="hero-buttons"><a className="primary-link" href="#capabilities">Explore what we create <ArrowUpRight size={16}/></a><a className="quiet-link" href="#vision">Discover Ivirral <ArrowDown size={15}/></a></div>
      </div>
      <div className="hero-side-note"><span>IVT / 001</span><i/> <span>THE INFINITE DIMENSION</span></div>
      <div className="hero-bottom"><span>TECHNOLOGY THAT MOVES BUSINESS FORWARD.</span><span className="scroll-cue"><AudioLines size={13}/> SCROLL TO EXPLORE</span><span>INDEPENDENT BY DESIGN</span></div>
      <div className="hero-orbit-label"><span>IDEAS · ENGINEERING · EVOLUTION · </span></div>
    </section>

    <section className="manifesto section-shell" id="vision">
      <div className="manifesto-top reveal"><span className="section-index">01 / A DIFFERENT PERSPECTIVE</span><span className="section-aside">THOUGHTFUL TECHNOLOGY. REAL-WORLD PURPOSE.</span></div>
      <div className="manifesto-content">
        <h2 className="reveal">The future isn't<br/>something you wait for.<br/><em>It's something you build.</em></h2>
        <div className="manifesto-copy reveal"><div className="horizon-line"/><p>Ivirral Technologies exists to make useful technology more accessible, understandable and valuable to businesses. We believe the best digital work begins with curiosity, is shaped by clarity and earns its place through everyday usefulness.</p><p>We bring design thinking and practical engineering together — building the right thing, at the right level of complexity, for the people who will use it.</p><a href="#method" className="inline-arrow">How we approach the work <ArrowUpRight size={15}/></a></div>
      </div>
      <div className="manifesto-foot"><span>CLARITY BEFORE COMPLEXITY</span><span>CRAFT WITH INTENTION</span><span>BUILT TO KEEP EVOLVING</span></div>
    </section>

    <section className="capability-world section-shell" id="capabilities">
      <div className="section-heading reveal"><div><span className="section-index">02 / WHAT WE CREATE</span><h2>Four dimensions.<br/><em>One connected vision.</em></h2></div><p>From a first digital impression to the systems behind the scenes, we create technology that helps businesses move with greater clarity.</p></div>
      <div className="capability-layout">
        <div className="capability-selector" role="tablist" aria-label="Ivirral capabilities">
          {capabilities.map((item,index)=>{const Icon=item.icon;return <button key={item.id} role="tab" aria-selected={active===index} className={active===index?"capability-tab active":"capability-tab"} onClick={()=>setActive(index)}><span className="tab-number">{item.id}</span><Icon size={19}/><span className="tab-name">{item.name}</span><ChevronRight className="tab-arrow" size={17}/></button>})}
        </div>
        <article className="capability-detail" role="tabpanel" key={selected.id}>
          <div className="detail-topline"><span>{selected.tag}</span><span>IVT / CAPABILITY {selected.id}</span></div>
          <div className="detail-visual"><div className="detail-orbit orbit-a"/><div className="detail-orbit orbit-b"/><div className="detail-core"><selected.icon size={42} strokeWidth={1}/></div><span className="visual-coordinate">SYSTEM / {selected.id}</span><span className="visual-coordinate right">FORM FOLLOWS PURPOSE</span></div>
          <div className="detail-text"><h3>{selected.title}</h3><p>{selected.body}</p><ul>{selected.points.map(point=><li key={point}><Check size={14}/>{point}</li>)}</ul></div>
        </article>
      </div>
      <p className="scope-note"><Sparkles size={15}/> Every engagement is scoped around the actual requirement, available integrations and delivery capacity. We agree the deliverables before work begins.</p>
    </section>

    <section className="interlude">
      <div className="interlude-architecture"><div className="arch-ring ring-one"/><div className="arch-ring ring-two"/><div className="arch-column column-one"/><div className="arch-column column-two"/><div className="arch-column column-three"/><div className="arch-light"/></div>
      <div className="interlude-copy reveal"><span className="section-index">03 / THE CONNECTED PICTURE</span><h2>Not just digital<br/>pieces. <em>A whole.</em></h2><p>A website, an application and the workflows behind them can be designed to work as one coherent experience — connected where it matters, independent where it should be.</p><a className="inline-arrow" href="#contact">Imagine what we could connect <ArrowUpRight size={15}/></a></div>
      <div className="interlude-caption"><span>AN ECOSYSTEM IS MORE THAN ITS PARTS</span><span>CONCEPT / 3D STUDY 001</span></div>
    </section>

    <section className="method section-shell" id="method">
      <div className="section-heading reveal"><div><span className="section-index">04 / HOW WE WORK</span><h2>Make the complex<br/><em>feel considered.</em></h2></div><p>We keep collaboration direct and delivery transparent. The approach is founder-led, with specialist support considered when a project's scope needs additional expertise or capacity.</p></div>
      <div className="method-grid">{steps.map(([number,title,copy],i)=><article className="method-step reveal" key={number}><div className="method-step-top"><span>{number}</span><div className="method-glyph">{i===0?<Orbit/>:i===1?<Sparkles/>:i===2?<Code2/>:<ArrowUpRight/>}</div></div><h3>{title}</h3><p>{copy}</p><div className="method-track"><i style={{"--progress":(i+1)*25+"%"}}/></div></article>)}</div>
      <div className="method-note"><span>DIRECT COMMUNICATION</span><span>VISIBLE PROGRESS</span><span>REALISTIC COMMITMENTS</span><span>LONG-TERM THINKING</span></div>
    </section>

    <section className="contact-world" id="contact">
      <div className="contact-backdrop"><div className="contact-portal"/><div className="contact-grid"/></div>
      <div className="contact-content">
        <div className="contact-intro reveal"><span className="section-index">05 / THE NEXT DIMENSION</span><h2>What could we<br/><em>build together?</em></h2><p>Tell us what you're imagining. We'll start with the problem, explore the possibilities and help define a practical next step.</p></div>
        <div className="contact-panel reveal">
          <label htmlFor="project-kind">WHAT ARE YOU LOOKING TO CREATE?</label>
          <div className="project-choices">{["Digital experience","Web application","Automation / integration","Something to explore"].map(item=><button key={item} className={project===item?"choice selected":"choice"} onClick={()=>{setProject(item);setSubmitted(false)}}>{item}{project===item&&<Check size={14}/>}</button>)}</div>
          <label htmlFor="project-context">A LITTLE ABOUT THE IDEA</label>
          <textarea id="project-context" value={message} onChange={e=>{setMessage(e.target.value);setSubmitted(false)}} placeholder="What are you trying to make possible?" rows={4}/>
          <button className="send-brief" onClick={sendBrief}>Open project conversation <ArrowUpRight size={16}/></button>
          <p className="form-footnote">This opens an email draft addressed to Ivirral Technologies. Nothing is sent automatically.</p>
          {submitted&&<span className="draft-status">Your email draft is being prepared.</span>}
        </div>
      </div>
      <footer className="site-footer"><a className="brand-lockup" href="#top"><img src="/ivirral-brand.svg" alt=""/><span>IVIRRAL<small>TECHNOLOGIES</small></span></a><span>TECHNOLOGY THAT MOVES BUSINESS FORWARD.</span><a href="mailto:ivirraltechnologies@gmail.com">GET IN TOUCH <ArrowUpRight size={13}/></a><a href="#top" className="back-top">BACK TO TOP ↑</a></footer>
    </section>
  </main>;
}

export default App;
