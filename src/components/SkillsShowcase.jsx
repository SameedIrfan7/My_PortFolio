import { skills } from "../constants";

const allTools = [...skills,
  { name: 'Google Apps Script', type: 'Workspace automation', mark: 'GAS' },
  { name: 'Ansible', type: 'Infrastructure automation', mark: 'A' },
  { name: 'PostgreSQL', type: 'Relational database', mark: 'PG' },
  { name: 'Codex', type: 'AI coding', mark: '>_' },
  { name: 'Gemini', type: 'AI & multimodal', mark: '✦' },
];

const toolRows = [
  allTools.filter((_, index) => index % 2 === 0),
  allTools.filter((_, index) => index % 2 === 1),
];

export default function SkillsShowcase() {
  return (
    <div className="skills-showcase" role="region" aria-label="Technology stack">
      {toolRows.map((tools, rowIndex) => (
        <div className="skills-marquee-row" key={rowIndex}>
          <div className={`skills-marquee-track ${rowIndex === 0 ? 'moves-left' : 'moves-right'}`}>
            {[0, 1].map(copyIndex => (
              <div
                className="skills-marquee-group"
                key={copyIndex}
                aria-hidden={copyIndex === 1 ? 'true' : undefined}
                role="list"
              >
                {tools.map(skill => (
                  <article className="skill-cell" key={skill.name} role="listitem">
                    {skill.imageUrl
                      ? <img src={skill.imageUrl} alt="" />
                      : <b className="tool-lettermark" aria-hidden="true">{skill.mark}</b>}
                    <span>{skill.name}</span>
                    <small>{skill.type}</small>
                  </article>
                ))}
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
