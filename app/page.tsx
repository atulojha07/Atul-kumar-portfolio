 "use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowDown, ArrowRight, ArrowUpRight, Github, Linkedin, Mail, Menu, X,
  Code2, Database, BarChart3, BrainCircuit, Layers3, ExternalLink,
  Download, Terminal, Sparkles, GraduationCap, BriefcaseBusiness, Send,Phone,
  MessageCircle, Sun, Moon,
} from "lucide-react";
const skills = [
  { title: "Programming", icon: Code2, items: ["Python", "Java", "JavaScript", "SQL"] },
  { title: "Web development", icon: Layers3, items: ["HTML", "CSS", "React", "Next.js", "Tailwind CSS"] },
  { title: "Backend & databases", icon: Database, items: ["Flask", "REST APIs", "SQLite", "Database fundamentals"] },
  { title: "Data & problem solving", icon: BarChart3, items: ["Excel", "Power BI", "Data analysis", "DSA", "OOP"] },
];

const projects = [
  // {
  //   number: "01", name: "My Drive", type: "Web application",
  //   description: "A personal cloud-drive style application concept focused on organizing files and folders, with upload, rename and delete workflows.",
  //   stack: ["Web development", "File handling", "CRUD"],
  //   status: "Project details to verify", github: "https://github.com/atulojha07"
  // },
  {
    number: "01", name: " Java-ESM-Project", type: "Backend application",
    description: "A task management application / Employee Management System built around task creation, updates, deadlines and activity tracking using CRUD and SQLite.",
    stack: ["Java", "Database", "MySQL","CRUD"],
    status: "Project details to verify", github: "https://github.com/atulojha07"
  },
  {
    number: "02", name: "Store-sale Ananlysis", type: "Data-Analytics",
    description: "The process begins by ingesting and cleaning multi-store sales logs, promotional calendars, and store metadata—standardizing dates, removing duplicates, and separating product returns—before engineering core business metrics such as net sales, gross profit margin, and average order value..",
    stack: ["Python", "Exel", "PowerBI","SQL"],
    status: "Verify Project ", github: "https://github.com/atulojha07"
  },
  // {
  //   number: "04", name: "Java Program", type: "Database application",
  //   description: "An inventory tracking project concept for managing items and records with Python, SQLite and file-handling fundamentals.",
  //   stack: ["Python", "SQLite", "File handling"],
  //   status: "Planned / confirm status", github: ""
  // },
];

const fade = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55 } }
};

function SectionTitle({ eyebrow, title, text }: { eyebrow: string; title: string; text: string }) {
  return <motion.div variants={fade} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.25 }} className="section-title">
    <span className="eyebrow">{eyebrow}</span><h2>{title}</h2><p>{text}</p>
  </motion.div>;
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const nav = [["About", "#about"], ["Skills", "#skills"], ["Projects", "#projects"], ["Education", "#education"], ["Contact", "#contact"]];
  const closeMenu = () => setMenuOpen(false);

  return <main>
    {contactOpen && (
      <div className="contact-overlay" onClick={() => setContactOpen(false)}>
        <section
          className="contact-popup"
          role="dialog"
          aria-modal="true"
          aria-labelledby="contact-popup-title"
          onClick={(event) => event.stopPropagation()}
        >
          <button
            type="button"
            className="popup-close"
            aria-label="Close contact details"
            onClick={() => setContactOpen(false)}
          >
            <X size={20} />
          </button>
          <img className="contact-avatar" src="/profile.png" alt="Atul Kumar" />
          <span className="eyebrow">LET'S CONNECT</span>
          <h2 id="contact-popup-title">Atul Kumar</h2>
          <p className="contact-role">Software Developer · Data & Analytics</p>
          <div className="contact-details">
            <a href="tel:+917255852835"><Phone size={17} /> +91 72558 52835</a>
            <a href="https://wa.me/917255852835" target="_blank" rel="noreferrer"><MessageCircle size={17} /> WhatsApp</a>
            <a href="mailto:atul204aju@gmail.com"><Mail size={17} /> atul204aju@gmail.com</a>
          </div>
          <div className="contact-social-links">
            <a href="https://github.com/atulojha07" target="_blank" rel="noreferrer"><Github size={17} /> GitHub</a>
            <a href="https://www.linkedin.com/in/atul-kumar-" target="_blank" rel="noreferrer"><Linkedin size={17} /> LinkedIn</a>
          </div>
          <a className="button primary whatsapp-button" href="https://wa.me/917255852835" target="_blank" rel="noreferrer">
            <MessageCircle size={17} /> Message on WhatsApp <ArrowUpRight size={16} />
          </a>
        </section>
      </div>
    )}
    <div className="noise" />
    <header className="header">
      <a href="#home" className="brand" onClick={closeMenu}><span className="brand-mark">AK</span><span>Atul<span className="muted">-Kumar</span></span></a>
      <button className="mobile-toggle" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
      <nav className={menuOpen ? "nav open" : "nav"}>
        {nav.map(([label, href]) => <a key={label} href={href} onClick={closeMenu}>{label}</a>)}
        <a className="nav-cta" href="mailto:atul204aju@gmail.com" onClick={closeMenu}>Let's talk <ArrowUpRight size={15}/></a>
      </nav>
    </header>

    <section className="hero section-wrap" id="home">
      <div className="hero-copy">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .5 }} className="availability"><span className="pulse" /> OPEN TO ENTRY-LEVEL OPPORTUNITIES</motion.div>
        <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .65, delay: .1 }}>Building ideas<br/>into <span className="gradient-text">digital solutions.</span></motion.h1>
        <motion.p className="hero-lead" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .35 }}>I'm <strong>Atul Kumar</strong> — a BCA graduate pursuing MCA, interested in software development, data science and data analytics.</motion.p>
        <motion.div className="hero-actions" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .45 }}>
          <a href="#projects" className="button primary">Explore my work <ArrowUpRight size={17}/></a>
          <button
  className="button secondary"
  onClick={() => setContactOpen(true)}
>
  Get in touch <Mail size={16}/>
</button>
        </motion.div>
        <div className="hero-social"> <a
    href="https://github.com/atulojha07"
    target="_blank"
    rel="noreferrer"
  >
    <Github size={17}/> GitHub
  </a>

  <a
    href="https://www.linkedin.com/in/atul-kumar-"
    target="_blank"
    rel="noreferrer"
  >
    <Linkedin size={17}/> LinkedIn
  </a><span className="social-note">You can Find Information here </span></div>
      </div>
      <motion.div className="hero-visual" initial={{ opacity: 0, scale: .94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: .7, delay: .2 }}>
        <div className="orb orb-one"/><div className="orb orb-two"/>
        <div className="code-window">
          <div className="window-bar"><div className="window-dots"><i/><i/><i/></div><span>atul_kumar.py</span><Terminal size={14}/></div>
          <div className="code-body">
            <div><span className="line-no">01</span><span className="code-purple">class</span> <span className="code-blue">Developer</span>:</div>
            <div><span className="line-no">02</span>  <span className="code-purple">def</span> <span className="code-yellow">__init__</span>(self):</div>
            <div><span className="line-no">03</span>    self.name = <span className="code-green">"Atul Kumar"</span></div>
            <div><span className="line-no">04</span>    self.degree = <span className="code-green">"BCA"</span></div>
            <div><span className="line-no">05</span>    self.currently = <span className="code-green">"MCA"</span></div>
            <div><span className="line-no">06</span>    self.focus = [</div>
            <div><span className="line-no">07</span>      <span className="code-green">"Software Development"</span>,</div>
            <div><span className="line-no">08</span>      <span className="code-green">"Data &amp; Analytics"</span></div>
            <div><span className="line-no">09</span>    ]</div>
            <div><span className="line-no">10</span>    self.mindset = <span className="code-green">"Always learning"</span></div>
            <div className="cursor-line"><span className="line-no">11</span><span className="cursor"/></div>
          </div>
          <div className="code-footer"><span><span className="tiny-dot"/> Ready to build</span><span>UTF-8&nbsp; • &nbsp;Python</span></div>
        </div>
        <div className="floating-chip chip-top"><Sparkles size={15}/> Curious mind</div>
        <div className="floating-chip chip-bottom"><Code2 size={16}/> Learn · Build · Improve</div>
      </motion.div>
      <a href="#about" className="scroll-cue"><ArrowDown size={15}/> SCROLL TO EXPLORE</a>
    </section>

    <section className="section-wrap about-section" id="about">
      <SectionTitle eyebrow=" ABOUT ME" title="A little about my journey." text="A growing technologist focused on strong fundamentals and practical, hands-on learning."/>
      <div className="about-grid">
        <motion.div variants={fade} initial="hidden" whileInView="show" viewport={{ once: true }} className="about-copy">
          <p className="large-copy">I enjoy understanding how technology works — then using that knowledge to create useful things.</p>
          <p>I have completed my Bachelor of Computer Applications (BCA) and am pursuing my Master of Computer Applications (MCA). My learning journey spans programming, web development, databases, data structures and analytics.</p>
          <p>I'm working toward an entry-level opportunity where I can contribute, learn from experienced teams and keep improving through real-world engineering challenges.</p>
          <a href="tel:+917255852835" className="text-link">Let's connect <ArrowRight size={16}/></a>
        </motion.div>
        <motion.div variants={fade} initial="hidden" whileInView="show" viewport={{ once: true }} className="about-cards">
          <div className="mini-card"><GraduationCap/><div><strong>Education</strong><span>BCA completed · MCA pursuing</span></div></div>
          <div className="mini-card"><BriefcaseBusiness/><div><strong>Career focus</strong><span>Entry-level software & data roles</span></div></div>
          <div className="mini-card"><BrainCircuit/><div><strong>Learning mindset</strong><span>DSA · Development · Analytics</span></div></div>
        </motion.div>
      </div>
    </section>

    <section className="section-wrap skills-section" id="skills">
      <SectionTitle eyebrow="TOOLKIT" title="Skills I'm building with." text="A practical toolkit across programming, web technologies, backend fundamentals and data."/>
      <div className="skills-grid">
        {skills.map((skill, i) => { const Icon = skill.icon; return <motion.article key={skill.title} className="skill-card" variants={fade} initial="hidden" whileInView="show" viewport={{ once: true }} transition={{ delay: i * .06 }}>
          <div className="skill-icon"><Icon size={21}/></div><h3>{skill.title}</h3><div className="tag-list">{skill.items.map(item => <span className="tag" key={item}>{item}</span>)}</div>
        </motion.article>; })}
      </div>
      <p className="micro-note">Skill list is an editable starting point. Keep only technologies you can confidently discuss in an interview.</p>
    </section>

    <section className="section-wrap projects-section" id="projects">
      <SectionTitle eyebrow="SELECTED WORK" title="Projects & practice." text="A selection of projects and practical builds that demonstrate my learning across software and data."/>
      <div className="projects-grid">
        {projects.map((project, i) => <motion.article key={project.number} className="project-card" variants={fade} initial="hidden" whileInView="show" viewport={{ once: true }} transition={{ delay: i * .07 }}>
          <div className="project-top"><span className="project-number">{project.number}</span><span className="project-type">{project.type}</span></div>
          <div className="project-art"><div className="art-grid"/><div className="art-icon">{i === 0 ? <Database/> : i === 1 ? <Layers3/> : i === 2 ? <GraduationCap/> : <BarChart3/>}</div><span className="art-label">BUILD / {project.number}</span></div>
          <h3>{project.name}</h3><p>{project.description}</p>
          <div className="tag-list">{project.stack.map(tag => <span className="tag" key={tag}>{tag}</span>)}</div>
          <div className="project-bottom"><span className="project-status">{project.status}</span>{project.github ? <a href={project.github} target="_blank" rel="noreferrer">GitHub <ExternalLink size={14}/></a> : <span className="link-placeholder">Add repository link</span>}</div>
        </motion.article>)}
      </div>
    </section>

    <section className="section-wrap education-section" id="education">
      <SectionTitle eyebrow="04 / EDUCATION" title="Learning is a continuous process." text="My academic foundation and the areas I'm actively strengthening."/>
      <div className="timeline">
        <div className="timeline-item"><span className="timeline-dot"/><div><span className="timeline-label">COMPLETED</span><h3>Bachelor of Computer Applications (BCA)| 2022-2025 |</h3><p>Computer applications,| programming fundamentals and core computer science concepts.</p></div></div>
        <div className="timeline-item"><span className="timeline-dot active"/><div><span className="timeline-label">IN PROGRESS</span><h3>Master of Computer Applications (MCA) |2025-2027 | </h3><p>Currently pursuing MCA. MMDU, Mullana  </p></div></div>
      </div>
      <div className="learning-strip"><span><Sparkles size={17}/> Currently strengthening</span><p>Data Structures & Algorithms · Web Development · Backend APIs · Data Analytics · Communication</p></div>
    </section>

    <section className="contact-section" id="contact">
      <div className="section-wrap contact-inner">
        <SectionTitle eyebrow="05 / CONTACT" title="Have an opportunity or an idea?" text="I'm open to entry-level opportunities, internships, collaborations and meaningful conversations."/>
        <div className="contact-panel">
          <div><span className="eyebrow">LET'S BUILD SOMETHING</span><h3>I'd love to hear from you.</h3><p>For roles, project discussions or collaboration, reach out through email or connect with me on LinkedIn.</p></div>
          <div className="contact-actions">
            <a className="button primary" href="mailto:atul204aju@gmail.com"><Mail size={17}/> Email me <ArrowUpRight size={16}/></a>
            <a className="button secondary" href="https://www.linkedin.com/in/atul-kumar-" target="_blank" rel="noreferrer"><Linkedin size={17}/> LinkedIn</a>
          </div>
        </div>
        <div className="footer"><a href="#home" className="brand"><span className="brand-mark">AK</span><span>Atul<span className="muted">Kumar</span></span></a><span>@copywrite Designed & built with curiosity by Atul Kumar❤️❤️.</span><a href="#home" className="back-top">Back to top ↑</a></div>
      </div>
    </section>
  </main>;
}
