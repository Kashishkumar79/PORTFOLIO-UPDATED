import { Link } from "react-router-dom";
import { profile, projects } from "../data.js";
import { MailIcon, ArrowIcon } from "../components/Icons.jsx";
import Carousel from "../components/Carousel.jsx";

// Two featured projects (the ones with screenshots)
const featured = projects.filter((p) => p.image).slice(0, 2);

export default function Home() {
  return (
    <>
      <section className="home full-screen">
        <p className="eyebrow">{profile.location}</p>
        <h1 className="hero-title">
          Hi, I'm <span className="accent-text">{profile.name}</span>.
        </h1>
        <p className="hero-sub">{profile.heroLine}</p>
        <div className="hero-actions">
          <Link to="/projects" className="btn primary">View Projects</Link>
          <a href="#highlights" className="btn ghost">Highlights</a>
        </div>
      </section>

      <section id="highlights" className="home-work">
        <div className="work-head">
          <h2>Highlights &amp; <span className="accent-text">Recent Work</span></h2>
        </div>
        <Carousel>
          {featured.map((p) => (
            <article key={p.id} className="hcard">
              <div className="hcard-media">
                <img src={p.image} alt={p.name} loading="lazy" />
              </div>
              <div className="hcard-info">
                <div>
                  <h3>{p.name}</h3>
                  <p className="muted small">{p.stack.slice(0, 3).join(" · ")}</p>
                </div>
                <Link to="/projects" className="hcard-link" aria-label={`More about ${p.name}`}>
                  <ArrowIcon />
                </Link>
              </div>
            </article>
          ))}
        </Carousel>
      </section>

      <section className="cta full-screen">
        <h2>Let's Build <span className="accent-text">Something Together.</span></h2>
        <p className="muted">Have an idea or a project? I'm open for collaboration, freelance work, or anything meaningful.</p>
        <Link to="/contact" className="btn ghost cta-btn">
          <MailIcon width="18" height="18" /> Get in Touch
        </Link>
      </section>
    </>
  );
}
