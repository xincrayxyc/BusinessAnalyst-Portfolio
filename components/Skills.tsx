const PROGRAMMING_SKILLS = [
  { name: "SQL", level: "Advanced", pct: 90 },
  { name: "Python", level: "Advanced", pct: 90 },
  { name: "R", level: "Competent", pct: 80 },
  { name: "Java / C++ / C", level: "Intermediate", pct: 55 },
];

const TOOLS_SKILLS = [
  { name: "Power BI", level: "Advanced", pct: 90 },
  { name: "Power Apps / Power Automate", level: "Competent", pct: 80 },
  { name: "SQL Server", level: "Advanced", pct: 90 },
  { name: "Jira / Confluence", level: "Advanced", pct: 90 },
  { name: "SAP / SAS / Streamlit / R Studio", level: "Applied", pct: 70 },
];

export default function Skills() {
  return (
    <section className="alt" id="skills">
      <div className="wrap">
        <div className="section-head">
          <div className="section-kicker">Capabilities</div>
          <h2 className="section-title">Skills &amp; Technologies</h2>
        </div>
        <div className="skills-grid">
          <div>
            <div className="skill-group-title">Tools &amp; Platforms</div>
            <div className="skill-rows">
              {TOOLS_SKILLS.map((skill) => (
                <div key={skill.name}>
                  <div className="skill-row">
                    <span className="skill-name">{skill.name}</span>
                    <span className="skill-level">{skill.level}</span>
                  </div>
                  <div className="skill-bar-track">
                    <div
                      className="skill-bar-fill"
                      style={{ width: `${skill.pct}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div>
            <div className="skill-group-title">Programming &amp; Querying</div>
            <div className="skill-rows">
              {PROGRAMMING_SKILLS.map((skill) => (
                <div key={skill.name}>
                  <div className="skill-row">
                    <span className="skill-name">{skill.name}</span>
                    <span className="skill-level">{skill.level}</span>
                  </div>
                  <div className="skill-bar-track">
                    <div
                      className="skill-bar-fill"
                      style={{ width: `${skill.pct}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="about-facts three-col" style={{ marginTop: "40px" }}>
          <div>
            <div className="fact-label">Methodologies</div>
            <div className="fact-value">
              Agile / Scrum Delivery, UAT Planning &amp; Execution, Business
              Process Mapping, Impact Assessment
            </div>
          </div>
          <div>
            <div className="fact-label">Soft skills</div>
            <div className="fact-value">
              Stakeholder Communication, Cross-Functional Collaboration,
              Critical Thinking, Adaptability
            </div>
          </div>
          <div>
            <div className="fact-label">Industries &amp; what&apos;s next</div>
            <div className="fact-value">
              Consumer goods, financial services, and pharma/healthcare —
              open to roles that bring that same mix of process and data work
              together
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
