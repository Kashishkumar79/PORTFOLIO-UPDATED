import { projects } from "../data.js";
import { GithubIcon, ArrowIcon } from "../components/Icons.jsx";

export default function Projects() {
  return (
    <section className="projects">
      <h2 className="page-title">Things I've <span className="accent-text">Built</span></h2>
      <p className="muted center">From real-time chat apps to AI-powered APIs, here is a selection of my work.</p>

      <div className="pj-list">
        {projects.map((p) => (
          <article key={p.id} className="pj-card">
            <span className="pj-num">{String(p.id).padStart(2, "0")}</span>

            <div className="pj-text">
              <div className="pj-tags">
                {p.stack.map((s) => <span key={s}>{s}</span>)}
              </div>
              <h3>{p.name}</h3>
              <p className="pj-para">{p.para}</p>
              <ul className="pj-points">
                {p.points.map((pt) => <li key={pt}>{pt}</li>)}
              </ul>
            </div>

            <div className="pj-media">
              {p.image ? (
                <img src={p.image} alt={p.name} loading="lazy" />
              ) : (
                <div className="pj-placeholder">{p.name}</div>
              )}
              <div className="pj-overlay">
                <a href={p.code} target="_blank" rel="noreferrer" className="pj-btn">
                  <GithubIcon width="18" height="18" /> GitHub
                </a>
                {p.live && (
                  <a href={p.live} target="_blank" rel="noreferrer" className="pj-btn live">
                    <ArrowIcon width="18" height="18" style={{ transform: "rotate(-45deg)" }} /> Live Demo
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
