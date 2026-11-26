const EXPERIENCE = [
  {
    date: "Sep 2026 — Present",
    tag: "Current",
    role: "Business Analyst, Corporate Solutions",
    org: "Plaza Premium Group · Full time",
    points: [
      "Managed, enhanced and maintained Microsoft Power Apps and Power Automate solutions, and led their rollout across multiple regions",
      "Worked with business users and vendors to map processes and requirements",
      "Reviewed functional and technical specs and kept requirements traceable from specs through testing, training and go-live sign-off",
      "Ran SIT, UAT and migration testing, coordinated rollouts and support, and managed change requests",
      "Facilitated stakeholder meetings and workshops to align on business needs, shape solution proposals, and define how systems should support day-to-day operations",
    ],
  },
  {
    date: "Mar 2026 — Aug 2026",
    tag: null,
    role: "Business Analyst",
    org: "Ewamed Sdn Bhd (Visamed International Sdn Bhd) · Full time",
    points: [
      "Gathered and documented business requirements, functional specifications, and acceptance criteria",
      "Managed UAT activities to confirm enhancements and solutions met business needs",
      "Coordinated with clients, stakeholders, and development teams throughout project delivery and go-live",
      "Analyzed business data and system performance to identify trends, issues, and improvement opportunities",
      "Tracked project progress, risks, and key metrics to support informed decision-making",
    ],
  },
  {
    date: "Nov 2024 — Feb 2026",
    tag: null,
    role: "Business Architecture Analyst",
    org: "Accenture Solutions Sdn Bhd · Full time",
    points: [
      "Delivered business transformation projects for global financial and consumer clients, supporting strategic initiatives and operational improvements",
      "Analyzed business processes and data to assess impacts and identify opportunities for optimization",
      "Coordinated cross-functional stakeholders in Agile delivery, driving sprint execution, UAT planning, and successful project outcomes",
      "Conducted data analysis and impact assessments to uncover business insights, mitigate risks, and drive process improvement",
    ],
  },
  {
    date: "Jul 2023 — Nov 2023",
    tag: "Internship",
    role: "Data Management Intern",
    org: "AstraZeneca Sdn Bhd",
    points: [
      "Worked closely with finance and IT teams to analyze ERP (SAP) workflows and prepare documentation for process improvement",
      "Built and maintained Power BI dashboards to deliver real-time performance insights and data-driven decision support",
      "Engaged with overseas teams to discuss ongoing campaigns and align on healthcare and hospitalization-related data requirements",
      "Supported cross-border coordination to ensure consistent reporting standards across regional stakeholders",
    ],
  },
];

export default function Experience() {
  return (
    <section className="alt" id="experience">
      <div className="wrap">
        <div className="section-head">
          <div className="section-kicker">Experience</div>
          <h2 className="section-title">Professional Experience</h2>
        </div>
        {EXPERIENCE.map((job) => (
          <div className="exp-item" key={job.role + job.date}>
            <div>
              <div className="exp-meta-date">{job.date}</div>
              {job.tag && <span className="exp-tag">{job.tag}</span>}
            </div>
            <div>
              <div className="exp-role">{job.role}</div>
              <div className="exp-org">{job.org}</div>
              <ul className="exp-points">
                {job.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
