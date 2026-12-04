import { profile, aboutParas, education } from "../data.js";
import { GithubIcon, LinkedinIcon, MailIcon, InstagramIcon, DownloadIcon, PinIcon } from "../components/Icons.jsx";
import { Link } from "react-router-dom";

export default function About() {
  return (
    <section className="about">
      <div className="ah">
        <div className="ah-side">
          <img src="/images/profile.jpg" alt="Kashish Kumar" className="ah-photo" />
          <span className="ah-pill"><PinIcon width="14" height="14" /> {profile.location}</span>
          <div className="ah-langs">
            {profile.languages.map((l) => <span key={l} className="ah-pill">{l}</span>)}
          </div>
        </div>

        <div className="ah-main">
          <h1>{profile.name}</h1>
          <h2 className="ah-role">Full-Stack Developer &amp; Programmer</h2>
          <p className="ah-bio">
            I craft fast, scalable and user-focused web applications using MERN, Node.js and modern UI tools.
            With a strong foundation in C, C++, Java and DSA, I blend solid programming skills with clean design
            to turn ideas into reliable digital products.
          </p>
          <div className="ah-actions">
            <Link to="/contact" className="btn ghost"><MailIcon width="16" height="16" /> Get in Touch</Link>
            <a href="/resume.pdf" download className="btn ghost"><DownloadIcon width="16" height="16" /> Download Resume</a>
          </div>
          <div className="ah-socials">
            <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><GithubIcon width="18" height="18" /></a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><LinkedinIcon width="18" height="18" /></a>
            <a href={`mailto:${profile.email}`} aria-label="Email"><MailIcon width="18" height="18" /></a>
            <a href={profile.instagram} target="_blank" rel="noreferrer" aria-label="Instagram"><InstagramIcon width="18" height="18" /></a>
          </div>
        </div>

        <aside className="glass ah-open">
          <span className="label">Open to</span>
          <strong>Freelance &amp; Collaboration</strong>
        </aside>
      </div>

      <h3 className="sub-heading">My story</h3>
      <div className="about-text">
        {aboutParas.map((p, i) => <p key={i}>{p}</p>)}
        <p className="summary">{profile.summary}</p>
      </div>

      <h3 className="sub-heading">Education</h3>
      <div className="timeline">
        {education.map((e) => (
          <div className="timeline-item" key={e.title}>
            <span className="dot" />
            <div className="glass timeline-card">
              <span className="year">{e.year}</span>
              <h4>{e.title}</h4>
              <p className="muted">{e.place}</p>
              <span className="note">{e.note}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
