const TIMELINE = [
  {
    date: "SEP 2026 — PRESENT",
    role: "Business Analyst, Corporate Solutions",
    org: "Plaza Premium Group",
    current: true,
  },
  {
    date: "MAR 2026 — AUG 2026",
    role: "Business Analyst",
    org: "Ewamed Sdn Bhd (Visamed International)",
    current: false,
  },
  {
    date: "NOV 2024 — FEB 2026",
    role: "Business Architecture Analyst",
    org: "Accenture Solutions",
    current: false,
  },
  {
    date: "JUL 2023 — NOV 2023",
    role: "Data Management Intern",
    org: "AstraZeneca",
    current: false,
  },
];

export default function Hero() {
  return (
    <section className="hero" id="about">
      <div className="hero-blueprint"></div>
      <div className="wrap hero-inner">
        <div className="hero-eyebrow">Business Analyst · Data &amp; Process</div>
        <h1>
          Turning Business Questions Into{" "}
          <em>Structured, Data-Backed</em> Decisions.
        </h1>
        <p className="lede">
          I&apos;m a business analyst working at the intersection of process,
          data, and delivery — currently driving requirements, UAT, and
          stakeholder coordination at Plaza Premium Group, after business
          analysis at Ewamed (Visamed International), two years across
          Accenture&apos;s global transformation practice, and a data
          analytics internship at AstraZeneca.
        </p>
        <div className="hero-actions">
          <a href="#projects" className="btn btn-primary">
            View case studies
          </a>
          <a href="#contact" className="btn btn-secondary">
            Get in touch
          </a>
        </div>
        <div className="timeline-strip">
          {TIMELINE.map((item) => (
            <div
              key={item.date}
              className={`timeline-item ${item.current ? "current" : ""}`}
            >
              <div className="timeline-date">{item.date}</div>
              <div className="timeline-role">{item.role}</div>
              <div className="timeline-org">{item.org}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
