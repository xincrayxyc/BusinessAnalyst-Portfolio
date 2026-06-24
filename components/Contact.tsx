export default function Contact() {
  return (
    <section className="contact-section" id="contact">
      <div className="wrap">
        <h2 className="contact-title">
          Let&apos;s Talk About How I Can Help Your Team.
        </h2>
        <p className="contact-sub">
          Open to business analyst, project delivery, and data analytics
          opportunities. Reach out directly or connect on LinkedIn.
        </p>
        <div className="contact-grid">
          <div className="contact-item">
            <div className="contact-label">Email</div>
            <div className="contact-value">
              <a href="mailto:xycheong66@gmail.com">xycheong66@gmail.com</a>
            </div>
          </div>
          <div className="contact-item">
            <div className="contact-label">Phone</div>
            <div className="contact-value">+60-166758328</div>
          </div>
          <div className="contact-item">
            <div className="contact-label">LinkedIn</div>
            <div className="contact-value">
              <a
                href="https://www.linkedin.com/in/xinyeecheong12"
                target="_blank"
                rel="noopener noreferrer"
              >
                linkedin.com/in/xinyeecheong12
              </a>
            </div>
          </div>
          <div className="contact-item">
            <div className="contact-label">Location</div>
            <div className="contact-value">Petaling Jaya, Selangor, MY</div>
          </div>
        </div>
        <a
          href="mailto:xycheong66@gmail.com"
          className="btn btn-primary"
          style={{ marginTop: "32px" }}
        >
          Send an email
        </a>
      </div>
    </section>
  );
}
