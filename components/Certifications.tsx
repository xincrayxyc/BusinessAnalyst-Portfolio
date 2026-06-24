const CERTIFICATIONS = [
  {
    year: "2024",
    title: "SAS – APU Joint Certificate in Computer Science and Data Analytics",
    issuer: "Issued by SAS (Statistical Analysis System)",
    desc: "Technical training in computer systems design and algorithmic approaches to knowledge discovery from datasets, with a focus on practical, industry-aligned application",
  },
  {
    year: "2024",
    title: "International Conference (SIET) — Finalist, Conference Presentation",
    issuer: "First Author",
    desc: '"Machine Learning Applied Optimization of Electric Vehicle Ranges and Charging Network Deployment"',
  },
  {
    year: "2024",
    title: "International Conference (ICDECT) — Paper Presented",
    issuer: "First Author",
    desc: '"Optimization and Deep Learning of Identifying Brain Tumor"',
  },
  {
    year: "2022",
    title: "Public Policy Competition, PeBs Subang Jaya — Finalist Team",
    issuer: "Team Participation",
    desc: "Shortlisted as one of the finalist teams in the competition, presenting policy recommendations to a panel of judges",
  },
];

export default function Certifications() {
  return (
    <section id="certifications">
      <div className="wrap">
        <div className="section-head">
          <div className="section-kicker">Recognition</div>
          <h2 className="section-title">Certifications &amp; Achievements</h2>
        </div>
        <div className="cert-list">
          {CERTIFICATIONS.map((cert) => (
            <div className="cert-item" key={cert.title}>
              <div className="cert-year">{cert.year}</div>
              <div>
                <div className="cert-title">{cert.title}</div>
                <div className="cert-issuer">{cert.issuer}</div>
                <div className="cert-desc">{cert.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
