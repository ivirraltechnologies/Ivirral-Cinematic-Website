import { useEffect, useState } from "react";
import { ArrowDownRight, ArrowUpRight, Menu, X, DoorOpen, Monitor, Workflow, Server, Users, Building2 } from "lucide-react";
import SceneCanvas from "./SceneCanvas.jsx";
import "./App.css";

const rooms = [
  { id: "entrance", label: "Reception", short: "WELCOME", eyebrow: "WELCOME TO IVIRRAL", title: <>Ideas start<br /><em>at the entrance.</em></>, copy: "Step inside Ivirral Technologies. Explore the people, thinking and engineering behind the digital experiences we create.", side: "RECEPTION / IDENTITY", icon: Building2 },
  { id: "web", label: "Web studio", short: "WEB", eyebrow: "DIGITAL EXPERIENCE STUDIO", title: <>Digital experiences<br /><em>made meaningful.</em></>, copy: "Explore how we shape purposeful business websites, responsive interfaces and engaging online experiences.", side: "WEBSITE / EXPERIENCE", icon: Monitor },
  { id: "product", label: "Application Engineering", short: "APPLICATIONS", eyebrow: "APPLICATION ENGINEERING", title: <>Business ideas<br /><em>become useful tools.</em></>, copy: "We design and develop custom web applications, business dashboards and internal platforms around real operational needs.", side: "APPLICATIONS / SYSTEMS", icon: Monitor },
  { id: "automation", label: "Automation lab", short: "AUTOMATION", eyebrow: "CONNECTED OPERATIONS", title: <>Less repetition.<br /><em>More possibility.</em></>, copy: "See how integrations, workflow automation and connected systems can simplify everyday operations.", side: "WORKFLOWS / INTEGRATION", icon: Workflow },
  { id: "infrastructure", label: "Infrastructure & Technology", short: "SYSTEMS", eyebrow: "INFRASTRUCTURE & TECHNOLOGY", title: <>A stronger foundation<br /><em>for what comes next.</em></>, copy: "Explore the technology foundations behind digital products: hosting, deployment, databases, integrations and system reliability.", side: "DATA / DEPLOYMENT", icon: Server },
  { id: "collaboration", label: "Client Meeting Room", short: "LET'S TALK", eyebrow: "CLIENT COLLABORATION", title: <>Your next idea<br /><em>has a place here.</em></>, copy: "We discuss your goals, map requirements and shape a practical delivery plan together before development begins.", side: "DISCOVERY / DELIVERY", icon: Users }
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeRoom, setActiveRoom] = useState(0);

  useEffect(() => {
    const sections = [...document.querySelectorAll("[data-room]")];
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActiveRoom(Number(entry.target.dataset.room));
      });
    }, { threshold: 0.55 });
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const goToRoom = (index) => {
    document.getElementById("room-" + rooms[index].id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    setActiveRoom(index);
    setMenuOpen(false);
  };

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
          <button className="nav-room-link" onClick={() => goToRoom(0)}>Explore office</button>
          <button className="nav-room-link" onClick={() => goToRoom(1)}>What we build</button>
          <button className="nav-room-link" onClick={() => goToRoom(4)}>Our systems</button>
          <button className="nav-cta" onClick={() => goToRoom(5)}>Start a project <ArrowUpRight size={14} /></button>
        </nav>
      </header>

      <aside className="room-dock" aria-label="Choose a room">
        <span className="dock-label">EXPLORE THE OFFICE</span>
        {rooms.map((room, index) => {
          const Icon = room.icon;
          return <button key={room.id} className={activeRoom === index ? "room-link active" : "room-link"} onClick={() => goToRoom(index)} aria-current={activeRoom === index ? "location" : undefined}>
            <Icon size={15} /><span>{room.label}</span><i />
          </button>;
        })}
      </aside>

      <div className="room-progress" aria-hidden="true"><span style={{ height: ((activeRoom + 1) / rooms.length * 100) + "%" }} /></div>

      {rooms.map((room, index) => (
        <section className={"room-section room-section-" + room.id} id={"room-" + room.id} data-room={index} key={room.id}>
          <div className={"room-copy " + (index % 2 ? "copy-right" : "copy-left")}>
            <span className="eyebrow"><i /> {room.eyebrow}</span>
            <span className="room-counter">ROOM 0{index + 1} <b>/</b> 0{rooms.length}</span>
            <h1>{room.title}</h1>
            <p>{room.copy}</p>
            {index < rooms.length - 1
              ? <button className="explore-link" onClick={() => goToRoom(index + 1)}>ENTER {rooms[index + 1].label.toUpperCase()} <ArrowDownRight size={17} /></button>
              : <a className="explore-link" href="mailto:ivirraltechnologies@gmail.com?subject=Project%20enquiry%20%E2%80%94%20Ivirral%20Technologies">START A CONVERSATION <ArrowUpRight size={17} /></a>}
          </div>
          <div className="room-side">{room.side}</div>
        </section>
      ))}

      <footer className="office-footer">
        <a className="brand footer-brand" href="#top"><img src="/ivirral-brand.svg" alt="" /><span>IVIRRAL<small>TECHNOLOGIES</small></span></a>
        <span>TECHNOLOGY THAT MOVES BUSINESS FORWARD.</span>
        <span>© IVIRRAL TECHNOLOGIES</span>
      </footer>
    </main>
  );
}

export default App;
