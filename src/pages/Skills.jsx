import { skillGroups } from "../data.js";

export default function Skills() {
  return (
    <section className="skills">
      <h2 className="page-title">My <span className="accent-text">skills</span></h2>
      <p className="muted center">The tools I use to build, ship and optimize.</p>

      <div className="skill-groups">
        {skillGroups.map((g) => (
          <div className="glass skill-group" key={g.title}>
            <h3>{g.title}</h3>
            <div className="chips">
              {g.items.map((item) => (
                <span className="chip" key={item.name}>
                  {item.icon && <img src={item.icon} alt="" />}
                  {item.name}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
