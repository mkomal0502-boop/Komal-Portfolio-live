import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowDownRight, ArrowUpRight, Github, Linkedin, Instagram, Mail, Menu, X, Download, Code2, Layers3, Globe2 } from 'lucide-react';
import './style.css';

const projects = [
  { number: '01', name: 'PriceWise', type: 'Full-stack project · E-commerce', description: 'PriceWise is a product price-comparison platform built around one simple idea: compare the same product across different shopping websites in one place. The goal is to help shoppers make informed decisions by viewing prices side by side, spotting the best available deal and exploring product price trends. I’m developing the experience with a React frontend and a Node.js/Express backend, with MongoDB for storing product and user data. The project also explores price-history visualisation, wishlist features and user authentication.', stack: 'React · JavaScript · Node.js · Express.js · MongoDB · REST API · Chart.js · Bootstrap', status: 'In progress', link: 'https://github.com/mkomal0502' },
  { number: '02', name: 'CloudHub', type: 'Frontend project · Cloud platform', description: 'CloudHub is a cloud-based APK management portal concept. Its frontend provides a clear workflow for users to upload APK files, view their apps, manage profile details and track sessions, while the admin dashboard is designed for platform-level visibility. I focused on building a responsive dashboard layout, reusable React components, navigation across multiple screens, and a consistent interface for upload, billing, settings and app management. The current version is a frontend prototype, with backend integration planned as a next step.', stack: 'React · JavaScript (ES6+) · CSS3 · React Router · Lucide Icons', status: 'Frontend built', link: 'https://github.com/mkomal0502' },
  { number: '03', name: 'Komal Portfolio', type: 'Personal · Portfolio', description: 'My personal portfolio is designed to bring my work, skills and learning journey together in one place. Built with React and Vite, it uses reusable components, responsive layouts and small motion details to create a clear, personal introduction to my work as a Full Stack Developer.', stack: 'React · Vite · JavaScript · CSS3 · Lucide React · Responsive UI', status: 'You are here', link: 'https://github.com/mkomal0502' },
];

function Clock() {
  const [now, setNow] = useState(new Date());
  useEffect(() => { const timer = setInterval(() => setNow(new Date()), 1000); return () => clearInterval(timer); }, []);
  return <span className="clock">{new Intl.DateTimeFormat('en-IN', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false }).format(now)} <i>IST</i></span>;
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);
  useEffect(() => {
    const items = document.querySelectorAll('.section-block, .contact, .project-row, .skill-group, .hero-copy, .hero-visual, .about-grid > *, .work-heading > *');
    items.forEach((item, index) => {
      item.classList.add('reveal');
      item.style.setProperty('--reveal-delay', `${Math.min(index % 4, 3) * 85}ms`);
    });
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -5% 0px' });
    items.forEach((item) => observer.observe(item));

    const progress = document.querySelector('.scroll-progress span');
    let ticking = false;
    const updateProgress = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
      ticking = false;
    };
    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(updateProgress);
        ticking = true;
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    updateProgress();

    const rows = document.querySelectorAll('.project-row');
    const onPointerMove = (event) => {
      const rect = event.currentTarget.getBoundingClientRect();
      event.currentTarget.style.setProperty('--mouse-x', `${event.clientX - rect.left}px`);
      event.currentTarget.style.setProperty('--mouse-y', `${event.clientY - rect.top}px`);
    };
    rows.forEach((row) => row.addEventListener('pointermove', onPointerMove));
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScroll);
      rows.forEach((row) => row.removeEventListener('pointermove', onPointerMove));
    };
  }, []);
  const nav = [['About', '#about'], ['Work', '#work'], ['Skills', '#skills'], ['Contact', '#contact']];
  return (
    <div className="site-shell">\n      <div className="scroll-progress" aria-hidden="true"><span /></div>
      <header className="topbar">
        <a className="brand" href="#home" onClick={closeMenu}>komal<span>.</span></a>
        <div className="top-meta"><span className="availability"><b /> Open to opportunities</span><span className="top-time">VARANASI, IN&nbsp; <Clock /></span></div>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? <X /> : <Menu />}</button>
        <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>{nav.map(([label, href]) => <a key={label} href={href} onClick={closeMenu}>{label}</a>)}<a className="nav-contact" href="#contact" onClick={closeMenu}>Let’s talk <ArrowUpRight size={14}/></a></nav>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <p className="eyebrow"><span className="eyebrow-line"/> HELLO, I’M KOMAL MAURYA</p>
            <h1>Building for<br/><span>the</span> <em>web.</em></h1>
            <div className="hero-bottom">
              <p className="hero-intro">A <strong>Full Stack Developer</strong> focused on creating thoughtful, useful and user-friendly digital experiences — from the first line of code to the final interaction.</p>
              <a className="round-link" href="#about" aria-label="Scroll to about"><ArrowDownRight size={24}/></a>
            </div>
          </div>
          <div className="hero-visual">
            <div className="portrait-frame"><img src="/komal-profile.jpg" alt="Komal Maurya" /></div>
            <div className="portrait-caption"><span>DEVELOPER / CREATOR</span><span>BASED IN INDIA ↗</span></div>
            <div className="vertical-note">DESIGN MINDED · CODE DRIVEN</div>
          </div>
          <div className="hero-index"><span>SCROLL TO EXPLORE</span><span>01 — 04</span></div>
        </section>

        <section className="about section-wrap section-block" id="about">
          <div className="section-label"><span>01 / ABOUT</span><span>A LITTLE INTRODUCTION</span></div>
          <div className="about-grid">
            <h2>Curious by nature.<br/><span>Developer</span> by choice.</h2>
            <div className="about-text"><p>I’m Komal Maurya, a Computer Science Engineering student based in Varanasi, India, working towards becoming a Full Stack Developer. I enjoy creating clean, responsive interfaces and understanding the logic that powers them.</p><p>I’m currently growing my skills across the MERN stack — from building interactive React interfaces to developing server-side logic with Node.js and Express, working with MongoDB, and connecting applications through APIs. I learn best by turning ideas into projects, experimenting with new tools and improving each version through practice.</p><a className="text-link" href="#contact">A little more about me <ArrowUpRight size={16}/></a></div>
          </div>
          <div className="about-marquee" aria-label="Currently exploring technologies">
            <div className="marquee-track">
              <span>LEARN BY BUILDING</span><i>✳</i><span>REACT & JAVASCRIPT</span><i>✳</i><span>BACKEND DEVELOPMENT</span><i>✳</i><span>CREATIVE WEB EXPERIENCES</span><i>✳</i>
              <span>LEARN BY BUILDING</span><i>✳</i><span>REACT & JAVASCRIPT</span><i>✳</i><span>BACKEND DEVELOPMENT</span><i>✳</i><span>CREATIVE WEB EXPERIENCES</span><i>✳</i>
            </div>
          </div>
        </section>

        <section className="work section-wrap section-block" id="work">
          <div className="section-label"><span>02 / SELECTED WORK</span><span>THINGS I’VE BEEN BUILDING</span></div>
          <div className="work-heading"><h2>Selected<br/><em>projects.</em></h2><p>A few experiments, ideas and products I’ve worked on. Each one is a step forward in my journey as a developer.</p></div>
          <div className="project-list">{projects.map(p => <article className="project-row" key={p.number}><span className="project-number">{p.number}</span><div className="project-main"><div className="project-type">{p.type}</div><h3>{p.name}</h3><p>{p.description}</p><div className="project-stack">{p.stack}</div></div><div className="project-end"><span className="project-status"><b/>{p.status}</span><a href={p.link} target="_blank" rel="noreferrer" aria-label={`View ${p.name} on GitHub`}><ArrowUpRight/></a></div></article>)}</div>
        </section>

        <section className="skills section-wrap section-block" id="skills">
          <div className="section-label"><span>03 / TOOLKIT</span><span>MY CURRENT TECH STACK</span></div>
          <div className="skills-grid"><div><h2>Tools of<br/><em>the trade.</em></h2><p>I like learning by making. Here are the technologies I’m currently working with and growing through.</p></div><div className="skill-groups"><div className="skill-group"><Code2/><div><span>FRONTEND</span><p>HTML5 · CSS3 · JavaScript (ES6+) · React.js · Vite · Bootstrap · Responsive Design</p></div></div><div className="skill-group"><Layers3/><div><span>BACKEND & DATABASE</span><p>Node.js · Express.js · REST API Development · MongoDB · CRUD Operations · Authentication Concepts</p></div></div><div className="skill-group"><Globe2/><div><span>TOOLS & OTHER</span><p>Git · GitHub · VS Code · Postman · Java · Chart.js · Figma (basics)</p></div></div></div></div>
        </section>

        <section className="education section-wrap section-block">
          <div className="section-label"><span>04 / BACKGROUND</span><span>WHERE I’M COMING FROM</span></div>
          <div className="education-row"><div><span className="mini-label">EDUCATION</span><h2>Computer Science<br/><em>Engineering.</em></h2></div><div className="education-detail"><h3>Bachelor of Technology (B.Tech)</h3><p>Computer Science & Engineering · AKTU</p><span>Final-year student · Varanasi, India</span></div></div>
        </section>

        <section className="contact section-wrap" id="contact">
          <div className="section-label"><span>05 / CONTACT</span><span>HAVE SOMETHING IN MIND?</span></div>
          <p className="eyebrow">LET’S MAKE IT HAPPEN</p><h2>Have a good<br/><em>idea?</em> Let’s talk.</h2>
          <a className="email-cta" href="mailto:mkomal0502@gmail.com">mkomal0502@gmail.com <ArrowUpRight/></a>
          <div className="contact-bottom"><p>For internships, freelance opportunities, collaborations or just a good conversation.</p><div className="social-links"><a href="https://github.com/mkomal0502" target="_blank" rel="noreferrer"><Github/> GitHub <ArrowUpRight/></a><a href="https://www.linkedin.com/" target="_blank" rel="noreferrer"><Linkedin/> LinkedIn <ArrowUpRight/></a><a href="https://www.instagram.com/komal_maurya.05/" target="_blank" rel="noreferrer"><Instagram/> Instagram <ArrowUpRight/></a></div></div>
        </section>
      </main>
      <footer className="footer section-wrap"><a className="brand" href="#home">komal<span>.</span></a><span>© 2026 KOMAL MAURYA · MADE WITH CURIOSITY</span><a href="#home">BACK TO TOP ↑</a></footer>
    </div>
  );
}

createRoot(document.getElementById('root')).render(<App />);
