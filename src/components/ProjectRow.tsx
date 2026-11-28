import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/content/projects";
import ProjectPlate from "./ProjectPlate";

type Props = { project: Project; heading?: "h2" | "h3"; eager?: boolean; index?: number };

const THEMES = ["t-violet", "t-lime", "t-blossom", "t-murram"];

export default function ProjectRow({ project, heading: Heading = "h3", eager, index = 0 }: Props) {
  return (
    <article
      className={`work-row ${THEMES[index % THEMES.length]}`}
      style={{ "--i": index } as React.CSSProperties}
      data-src="components/ProjectRow.tsx"
    >
      <div className="frame">
        {project.image ? (
          <Image
            {...project.image}
            alt={project.image.alt}
            sizes="(min-width: 900px) 44vw, 92vw"
            loading={eager ? "eager" : "lazy"}
          />
        ) : (
          <ProjectPlate project={project} />
        )}
      </div>
      <div>
        <p className="label flex flex-wrap gap-x-5 gap-y-1">
          <span className="status" data-status={project.status}>
            {project.status}
          </span>
          <span>{project.kind}</span>
        </p>
        <Heading className="mt-4">
          <Link href={`/work/${project.slug}`} className="after:absolute after:inset-0 after:z-10" data-cursor="Open" data-title={project.name}>
            {project.name}
          </Link>
        </Heading>
        <p className="lede mt-5 text-muted">{project.line}</p>
        <p className="label mt-6 !text-fg" aria-hidden="true">
          Read the case →
        </p>
      </div>
    </article>
  );
}
