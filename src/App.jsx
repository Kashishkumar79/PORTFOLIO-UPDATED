import { useEffect, useState } from "react";
import { Routes, Route, NavLink, useLocation } from "react-router-dom";
import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import Skills from "./pages/Skills.jsx";
import Projects from "./pages/Projects.jsx";
import Achievements from "./pages/Achievements.jsx";
import Contact from "./pages/Contact.jsx";
import { profile } from "./data.js";
import { GithubIcon, LinkedinIcon, MailIcon, InstagramIcon, CodeLinkIcon, HomeIcon, UserIcon, CodeIcon, FolderIcon, AwardIcon } from "./components/Icons.jsx";

const links = [
  { to: "/", label: "Home", Icon: HomeIcon },
  { to: "/about", label: "About", Icon: UserIcon },
  { to: "/skills", label: "Skills", Icon: CodeIcon },
  { to: "/projects", label: "Projects", Icon: FolderIcon },
  { to: "/achievements", label: "Achievements", Icon: AwardIcon },
  { to: "/contact", label: "Contact", Icon: MailIcon },
];

export default function App() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);

  // Open every page from the top, not at the previous scroll position
  useEffect(() => {
    setOpen(false);
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname]);

  return (
    <div className="app">
      <div className="blobs" aria-hidden="true">
        <span className="blob b1" />
        <span className="blob b2" />
      </div>

      <header className="navbar glass">
        <NavLink to="/" className="logo" aria-label="Home">
          <img src="/images/namelogo.png" alt="Kashish Kumar logo" />
        </NavLink>

        <nav className={`nav-links ${open ? "open" : ""}`}>
          {links.map(({ to, label, Icon }) => (
            <NavLink key={to} to={to} end={to === "/"}>
              <Icon />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>

        <button
          className={`burger ${open ? "active" : ""}`}
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          <span /><span /><span />
        </button>
      </header>

      <main key={pathname} className="page">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/skills" element={<Skills />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/achievements" element={<Achievements />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>

      <footer className="footer">
        <div className="footer-card">
          <h3>{profile.name}</h3>
          <p>Full-Stack Developer &amp; Programmer · Building clean, modern and meaningful digital experiences.</p>
          <div className="socials">
            <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><GithubIcon /></a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><LinkedinIcon /></a>
            <a href={`mailto:${profile.email}`} aria-label="Email"><MailIcon /></a>
            <a href={profile.instagram} target="_blank" rel="noreferrer" aria-label="Instagram"><InstagramIcon /></a>
            <a href={profile.github} target="_blank" rel="noreferrer" aria-label="Code"><CodeLinkIcon /></a>
          </div>
          <div className="divider" />
          <p className="copy">© 2026 {profile.name} · All rights reserved</p>
        </div>
      </footer>
    </div>
  );
}
