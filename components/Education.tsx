const EDUCATION = [
  {
    date: "2021 — 2024",
    school: "Asia Pacific University of Technology & Innovation (APU)",
    degree: "Bachelor of Computer Science (Hons), specialism in Data Analytics",
    extra: "Final year GPA: 3.66",
  },
  {
    date: "2020 — 2021",
    school: "Tunku Abdul Rahman University of Management and Technology",
    degree: "Cambridge A-Level, Science stream",
    extra: "Result: 2As 1B",
  },
];

export default function Education() {
  return (
    <section id="education">
      <div className="wrap">
        <div className="section-head">
          <div className="section-kicker">Education</div>
          <h2 className="section-title">Academic Background</h2>
        </div>
        <div className="edu-list">
          {EDUCATION.map((item) => (
            <div className="edu-item" key={item.school}>
              <div className="edu-date">{item.date}</div>
              <div>
                <div className="edu-school">{item.school}</div>
                <div className="edu-degree">{item.degree}</div>
                <div className="edu-extra">{item.extra}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
