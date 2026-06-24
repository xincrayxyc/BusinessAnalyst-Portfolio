"use client";

import Image from "next/image";

export type CaseFileData = {
  id: string;
  title: string;
  client: string;
  tags: string[];
  filterTags: string;
  skillTags?: string[]; // tools/technical skills used, shown in the case header
  background: React.ReactNode;
  role: React.ReactNode;
  methodologyTags: string[];
  approachPending: boolean;
  approachText?: React.ReactNode;
  challengesPending: boolean;
  challengesText?: React.ReactNode;
  outcome: React.ReactNode;
  images: string[]; // paths under /public, e.g. /projects/astute/01.jpg
  imagesNote?: string; // optional caption shown below the gallery, e.g. confidentiality notes
};

export default function CaseFile({
  data,
  isOpen,
  onToggle,
}: {
  data: CaseFileData;
  isOpen: boolean;
  onToggle: () => void;
}) {
  return (
    <div
      className={`case-file ${isOpen ? "open" : ""}`}
      data-tags={data.filterTags}
    >
      <div className="case-header" onClick={onToggle}>
        <div className="case-header-left">
          <span className="case-id">{data.id}</span>
          <span className="case-title">{data.title}</span>
          <span className="case-client">{data.client}</span>
          {data.skillTags && data.skillTags.length > 0 && (
            <div className="case-skill-tags">
              {data.skillTags.map((skill) => (
                <span className="case-skill-tag" key={skill}>
                  {skill}
                </span>
              ))}
            </div>
          )}
        </div>
        <svg
          className="case-chevron"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path d="M6 9l6 6 6-6" />
        </svg>
      </div>
      <div className="case-body">
        <div className="case-body-inner">
          <div className="case-grid">
            <div className="case-block">
              <div className="case-block-label">Business background</div>
              <p>{data.background}</p>
            </div>
            <div className="case-block">
              <div className="case-block-label">My role &amp; responsibilities</div>
              <p>{data.role}</p>
            </div>
            <div className="case-block">
              <div className="case-block-label">Approach &amp; methodology</div>
              {data.methodologyTags.length > 0 && (
                <div className="case-tags">
                  {data.methodologyTags.map((tag) => (
                    <span className="case-tag" key={tag}>
                      {tag}
                    </span>
                  ))}
                </div>
              )}
              {data.approachPending ? (
                <div
                  className="case-content-placeholder"
                  style={{ marginTop: "10px" }}
                >
                  Awaiting your input — methodology, frameworks, and
                  step-by-step approach to be added.
                </div>
              ) : (
                <p>{data.approachText}</p>
              )}
            </div>
            <div className="case-block">
              <div className="case-block-label">Challenges encountered</div>
              {data.challengesPending ? (
                <div className="case-content-placeholder">
                  Awaiting your input — specific challenges and how they were
                  addressed to be added.
                </div>
              ) : (
                <p>{data.challengesText}</p>
              )}
            </div>
          </div>

          <div className="case-gallery">
            <div className="case-block-label">Project visuals</div>
            {data.images.length > 0 ? (
              <div
                className={`case-gallery-grid ${
                  data.images.length === 1 ? "single-image" : ""
                }`}
              >
                {data.images.map((src) => {
                  const isMobile = /\/app-[^/]+\.(jpg|jpeg|png|webp)$/i.test(src);
                  return (
                    <div
                      className={`case-image ${isMobile ? "is-mobile" : ""}`}
                      key={src}
                    >
                      <Image
                        src={src}
                        alt={`${data.title} visual`}
                        width={isMobile ? 498 : 1200}
                        height={isMobile ? 1080 : 750}
                        style={{
                          width: "100%",
                          height: "100%",
                          objectFit: "contain",
                        }}
                      />
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="case-gallery-grid">
                <div className="case-image-placeholder">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  >
                    <rect x="3" y="3" width="18" height="18" rx="1" />
                    <circle cx="8.5" cy="8.5" r="1.5" />
                    <path d="M21 15l-5-5L5 21" />
                  </svg>
                  <span>Image pending</span>
                </div>
              </div>
            )}
            {data.imagesNote && (
              <p className="case-images-note">{data.imagesNote}</p>
            )}
          </div>

          <div className="case-outcome">
            <div className="case-block-label">Outcome / business impact</div>
            <p>{data.outcome}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
