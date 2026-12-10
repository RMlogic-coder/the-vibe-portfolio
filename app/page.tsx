"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, ArrowUpRight, Github, Linkedin, Mail, Menu, X, Sparkles, MoveUpRight } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "@studio-freight/lenis";

const timeline = [
  { year: "THE BEGINNING", title: "Curiosity became a habit.", text: "A fascination with technology, building things and figuring out how they work." },
  { year: "REVO SOFTWARES", title: "From ideas to institutions.", text: "Building software and working with educational institutions through Revo Softwares." },
  { year: "IIIT RAICHUR", title: "Learning by making.", text: "Computer Science student, exploring software engineering, AI/ML and product development." },
  { year: "TEDxIIIT RAICHUR", title: "Making ideas travel.", text: "Head Organizer for TEDxIIIT Raichur — bringing speakers, teams and an audience together." },
  { year: "RIGHT NOW", title: "Still in build mode.", text: "Learning, shipping projects, experimenting and looking for the next interesting problem." },
];

const projects = [
  { number: "01", name: "SURAYA", type: "AI · COMPUTER VISION · CROWD SAFETY", desc: "A smart crowd-management framework for pilgrimage centres, using computer vision to support safer movement.", tags: ["YOLOv8", "Python", "Flutter", "PostgreSQL"], color: "project-red" },
  { number: "02", name: "CAMPUS LEAVE", type: "FULL-STACK · PRODUCT ENGINEERING", desc: "A leave-management system designed around the workflows of a campus community.", tags: ["HTML / CSS / JS", "Node.js", "Supabase"], color: "project-blue" },
  { number: "03", name: "AWACS", type: "ENGINEERING · EXPERIMENTATION", desc: "An ongoing project exploring practical engineering through software and systems thinking.", tags: ["Research", "Development"], color: "project-yellow" },
  { number: "04", name: "REVO SOFTWARES", type: "ENTREPRENEURSHIP · SAAS", desc: "Working on software for educational institutions, with a focus on making everyday operations simpler.", tags: ["SaaS", "Education", "Product"], color: "project-green" },
];

function SectionLabel({ children }: { children: React.ReactNode }) {
  return <div className="section-label"><span className="label-dot" />{children}</div>;
}

export default function Home() {
  const mainRef = useRef<HTMLElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const { scrollYProgress } = useScroll();
  const progressScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const lenis = new Lenis({ lerp: 0.08, smoothWheel: true });
    let raf = 0;
    const tick = (time: number) => { lenis.raf(time); raf = requestAnimationFrame(tick); };
    raf = requestAnimationFrame(tick);
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.lagSmoothing(0);

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".reveal").forEach((el) => {
        gsap.fromTo(el, { y: 54, opacity: 0, rotate: -1.5 }, {
          y: 0, opacity: 1, rotate: 0, duration: 0.9, ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 88%", once: true }
        });
      });
      gsap.to(".orbit-sticker", { rotation: 360, duration: 24, repeat: -1, ease: "none" });
      gsap.to(".hero-scribble", { y: -12, rotation: 3, duration: 2.2, repeat: -1, yoyo: true, ease: "sine.inOut" });
      gsap.to(".hero-star", { rotation: 25, scale: 1.15, duration: 1.8, repeat: -1, yoyo: true, ease: "sine.inOut" });
    }, mainRef);
    return () => { ctx.revert(); cancelAnimationFrame(raf); lenis.destroy(); };
  }, []);

  const copyEmail = async () => {
    await navigator.clipboard.writeText("YOUR_EMAIL_HERE");
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <main ref={mainRef}>
      <motion.div className="scroll-progress" style={{ scaleX: progressScale }} />
      <nav className="nav">
        <a href="#top" className="brand-mark">RM<span>®</span></a>
        <div className="nav-links"><a href="#story">THE STORY</a><a href="#work">SELECTED WORK</a><a href="#about">ABOUT</a><a href="#contact">SAY HELLO ↗</a></div>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? <X /> : <Menu />}</button>
      </nav>
      {menuOpen && <div className="mobile-menu"><a onClick={() => setMenuOpen(false)} href="#story">THE STORY</a><a onClick={() => setMenuOpen(false)} href="#work">SELECTED WORK</a><a onClick={() => setMenuOpen(false)} href="#about">ABOUT</a><a onClick={() => setMenuOpen(false)} href="#contact">SAY HELLO ↗</a></div>}

      <section className="hero" id="top">
        <div className="hero-topline"><span>INDEPENDENT THINKER / COLLABORATIVE BUILDER</span><span>BASED IN INDIA · AVAILABLE WORLDWIDE</span></div>
        <div className="hero-content">
          <div className="hero-kicker"><span className="handwritten">hey, internet!</span><span className="tiny-star">✳</span></div>
          <h1 className="hero-title"><span>RYAN</span><span className="title-second">MANCHANDA<span className="period">.</span></span></h1>
          <div className="hero-bottom">
            <p className="hero-intro">I build things, bring people together<br />and turn <em>“what if?”</em> into <em>“what's next?”</em></p>
            <div className="hero-art" aria-label="Abstract paper collage illustration">
              <div className="paper-shadow" />
              <div className="portrait-card"><div className="portrait-head"><div className="hair" /><div className="face"><i className="eye eye-one" /><i className="eye eye-two" /><i className="smile" /></div></div><div className="portrait-body"><span>IN<br />PROGRESS</span></div></div>
              <div className="orbit-sticker">✳ &nbsp; IDEAS IN MOTION &nbsp; ✳ &nbsp; IDEAS IN MOTION &nbsp;</div>
              <div className="hero-scribble">building<br />something<br /><u>good.</u></div>
              <div className="hero-star">✳</div><div className="tape" />
            </div>
            <a href="#story" className="scroll-cue"><span>SCROLL TO EXPLORE</span><ArrowDown size={18} /></a>
          </div>
        </div>
        <div className="hero-footer"><span>DEVELOPER. ENTREPRENEUR. ORGANIZER.</span><span>ALWAYS IN BETA <small>✳</small></span></div>
      </section>

      <section className="intro-strip">
        <p>NOT JUST A PORTFOLIO. A LITTLE WINDOW INTO HOW I THINK, WHAT I MAKE, AND THE PEOPLE I MAKE IT WITH.</p>
        <span className="strip-stamp">MADE WITH<br />CURIOSITY ✳</span>
      </section>

      <section className="story section-pad" id="story">
        <div className="section-head reveal"><SectionLabel>01 / THE PLOT SO FAR</SectionLabel><h2>A few chapters.<br /><em>Many plot twists.</em></h2><p className="section-aside">The short version of a journey that's still being written.</p></div>
        <div className="timeline">
          <div className="timeline-line"><span /></div>
          {timeline.map((item, i) => <motion.article className="timeline-item reveal" key={item.year} whileHover={{ x: 8 }} transition={{ type: "spring", stiffness: 180, damping: 18 }}>
            <div className="timeline-marker">{String(i + 1).padStart(2, "0")}</div><div className="timeline-copy"><span className="eyebrow">{item.year}</span><h3>{item.title}</h3><p>{item.text}</p></div><span className="timeline-spark">✳</span>
          </motion.article>)}
        </div>
      </section>

      <section className="work section-pad" id="work">
        <div className="section-head reveal"><SectionLabel>02 / THINGS I'VE MADE</SectionLabel><h2>Less talking.<br /><em>More making.</em></h2><p className="section-aside">A few things from the workbench. Some polished, some still evolving.</p></div>
        <div className="project-grid">
          {projects.map((project) => <motion.article key={project.number} className={`project-card ${project.color}`} whileHover={{ y: -9, rotate: -0.5 }} transition={{ type: "spring", stiffness: 220, damping: 18 }}>
            <div className="project-top"><span>{project.number} / FEATURED PROJECT</span><ArrowUpRight size={22} /></div><div className="project-graphic"><span className="graphic-word">{project.name.slice(0, 2)}</span><span className="graphic-orbit">✳</span><span className="graphic-caption">FIELD NOTES<br />NO. {project.number}</span></div>
            <div className="project-info"><span className="eyebrow">{project.type}</span><h3>{project.name}</h3><p>{project.desc}</p><div className="tag-list">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div></div>
          </motion.article>)}
        </div>
        <p className="work-note">MORE EXPERIMENTS ARE HAPPENING OFF-CAMERA. <span>↗</span></p>
      </section>

      <section className="about section-pad" id="about">
        <div className="about-left reveal"><SectionLabel>03 / A LITTLE ABOUT ME</SectionLabel><h2>Part logic.<br />Part <em>let's see.</em></h2><div className="about-sticker">CURIOUS<br />BY DEFAULT ✳</div></div>
        <div className="about-right reveal"><p className="about-lead">I'm a Computer Science student at <strong>IIIT Raichur</strong>, a builder at heart, and someone who enjoys making ambitious ideas feel a little more possible.</p><p>My world sits somewhere between software, entrepreneurship, community-building and creative problem solving. I like learning by doing, working with people who care, and taking projects from a messy first thought to something real.</p><div className="interest-cloud"><span>SOFTWARE</span><span>AI / ML</span><span>STARTUPS</span><span>DESIGN</span><span>LEADERSHIP</span><span>GOOD IDEAS</span></div><div className="currently"><span className="live-dot" /> CURRENTLY EXPLORING <strong>PRODUCT ENGINEERING + AI</strong></div></div>
      </section>

      <section className="marquee" aria-label="Make things happen"><div className="marquee-track"><span>MAKE THINGS HAPPEN ✳ BUILD WITH PEOPLE ✳ STAY CURIOUS ✳ </span><span>MAKE THINGS HAPPEN ✳ BUILD WITH PEOPLE ✳ STAY CURIOUS ✳ </span></div></section>

      <section className="contact section-pad" id="contact">
        <div className="contact-top"><SectionLabel>04 / YOUR TURN</SectionLabel><span className="contact-note">HAVE A GOOD ONE IN MIND?</span></div>
        <h2 className="contact-title reveal">LET'S MAKE<br /><em>IT HAPPEN.</em></h2>
        <div className="contact-bottom"><p>Have a project, an opportunity, or just a wonderfully random idea? My inbox is open.</p><div className="contact-actions"><button className="email-button" onClick={copyEmail}><Mail size={18} /> {copied ? "EMAIL COPIED!" : "COPY EMAIL"} <MoveUpRight size={16} /></button><div className="socials"><a href="https://www.linkedin.com/in/YOUR_PROFILE/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin /></a><a href="https://github.com/YOUR_USERNAME" target="_blank" rel="noreferrer" aria-label="GitHub"><Github /></a></div></div></div>
      </section>

      <footer className="footer"><a className="footer-logo" href="#top">RM<span>®</span></a><span>DESIGNED TO BE A WORK IN PROGRESS.</span><a href="#top">BACK TO TOP ↑</a><span>© {new Date().getFullYear()} RYAN MANCHANDA</span></footer>
      <div className="cursor-note"><Sparkles size={13} /> GOOD THINGS TAKE CURIOSITY</div>
    </main>
  );
}
