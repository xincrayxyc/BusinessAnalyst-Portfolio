import Image from "next/image";
import fs from "fs";
import path from "path";

function getPortraitSrc(): string | null {
  const dir = path.join(process.cwd(), "public", "about");
  if (!fs.existsSync(dir)) return null;
  const files = fs.readdirSync(dir).filter((f) => /\.(jpe?g|png|webp)$/i.test(f));
  return files.length > 0 ? `/about/${files[0]}` : null;
}

export default function About() {
  const portraitSrc = getPortraitSrc();

  return (
    <section className="alt">
      <div className="wrap">
        <div className="section-head">
          <div className="section-kicker">About</div>
          <h2 className="section-title">A Bit More About How I Work</h2>
        </div>
        <div className="about-grid">
          <div className={`about-portrait ${portraitSrc ? "has-photo" : ""}`}>
            {portraitSrc ? (
              <Image
                src={portraitSrc}
                alt="Xin Yee Cheong portrait"
                width={480}
                height={600}
              />
            ) : (
              <span>
                [ Portrait photo placeholder — add a professional headshot to
                /public/about ]
              </span>
            )}
          </div>
          <div className="about-body">
            <p className="lead-line">
              I&apos;m an analytical business analyst with a foundation in
              computer science and data analytics, and hands-on experience
              translating that foundation into real delivery.
            </p>
            <p>
              In practice, that means a lot of requirements gathering, UAT
              coordination, and stakeholder facilitation, plus the data
              analysis that sits underneath good decisions.
            </p>
            <p>
              What I actually care about is making sure what the business
              needs and what the technology can realistically deliver end up
              matching. I get there through clear documentation, structured
              analysis, and following through from the first discovery
              conversation all the way to go-live. It's not just handing off
              a deck and moving on.
            </p>
            <p>
              I&apos;m just as happy writing a SQL query or building out a
              Power BI model as I am sitting in a room with stakeholders who
              need things explained plainly, without the jargon.
            </p>
            <div className="about-facts">
              <div>
                <div className="fact-label">Based in</div>
                <div className="fact-value">Petaling Jaya, Selangor, MY</div>
              </div>
              <div>
                <div className="fact-label">Languages</div>
                <div className="fact-value">
                  English &amp; Chinese (Advanced), Malay &amp; Cantonese
                  (Intermediate)
                </div>
              </div>
              <div>
                <div className="fact-label">Core focus</div>
                <div className="fact-value">
                  Business Analysis, Data Analytics, Delivery
                </div>
              </div>
              <div>
                <div className="fact-label">Currently</div>
                <div className="fact-value">
                  Business Analyst, Corporate Solutions @ Plaza Premium Group
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
