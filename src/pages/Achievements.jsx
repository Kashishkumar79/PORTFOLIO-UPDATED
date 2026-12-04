import { achievements } from "../data.js";

export default function Achievements() {
  const featured = achievements.find((a) => a.featured);
  const rest = achievements.filter((a) => !a.featured);

  return (
    <section className="achievements">
      <h2 className="page-title">Achievements & <span className="accent-text">certificates</span></h2>
      <p className="muted center">Competitions, certifications and courses that shaped my craft.</p>

      {featured && (
        <div className="glass feature-card">
          <div className="feature-rank">{featured.rank}</div>
          <div>
            <p className="muted small">{featured.type}</p>
            <h3>{featured.title}</h3>
            <p className="muted">{featured.org}</p>
          </div>
          <a href={featured.proof} target="_blank" rel="noreferrer" className="btn ghost small">View Certificate</a>
        </div>
      )}

      <div className="ach-grid">
        {rest.map((a) => (
          <div className="glass ach-card" key={a.id}>
            <span className="ach-rank">{a.rank}</span>
            <h4>{a.title}</h4>
            <p className="muted small">{a.org}</p>
            <p className="ach-type">{a.type}</p>
            <a href={a.proof} target="_blank" rel="noreferrer" className="ach-link">View Certificate →</a>
          </div>
        ))}
      </div>
    </section>
  );
}
