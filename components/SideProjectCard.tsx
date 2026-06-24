import Image from "next/image";

export type SideProjectData = {
  title: string;
  description: string;
  credit?: string;
  skillTags?: string[]; // tools/technical skills used
  image?: string; // path under /public, e.g. /projects/ev-charging/figure.jpg
  imageWidth?: number; // real pixel width of the image file, for sharp rendering
  imageHeight?: number; // real pixel height of the image file, for sharp rendering
  video?: string; // path under /public, e.g. /projects/stock-monitoring/demo.mp4
};

export default function SideProjectCard({ data }: { data: SideProjectData }) {
  return (
    <div className="side-card">
      <div className="side-card-title">{data.title}</div>
      {data.skillTags && data.skillTags.length > 0 && (
        <div className="case-skill-tags side-card-skill-tags">
          {data.skillTags.map((skill) => (
            <span className="case-skill-tag" key={skill}>
              {skill}
            </span>
          ))}
        </div>
      )}
      <div className="side-card-desc">{data.description}</div>
      {data.credit && <div className="side-card-credit">{data.credit}</div>}
      {data.video ? (
        <div className="side-card-figure has-image">
          <video controls preload="metadata" playsInline>
            <source src={data.video} />
            Your browser does not support embedded video.
          </video>
        </div>
      ) : data.image ? (
        <div className="side-card-figure has-image">
          <Image
            src={data.image}
            alt={`${data.title} figure`}
            width={data.imageWidth ?? 1200}
            height={data.imageHeight ?? 900}
            quality={90}
            sizes="(max-width: 760px) 100vw, 33vw"
          />
        </div>
      ) : (
        <div className="side-card-figure">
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
      )}
    </div>
  );
}
