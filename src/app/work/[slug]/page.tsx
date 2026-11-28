import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import ProjectPlate from "@/components/ProjectPlate";
import { getProject, projects } from "@/content/projects";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => projects.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = getProject((await params).slug);
  if (!project) return {};
  return { title: project.name, description: project.line, alternates: { canonical: `/work/${project.slug}` } };
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="rule grid gap-6 py-10 md:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] md:gap-12">
      <h2 className="h3 reveal">{title}</h2>
      <div className="reveal max-w-[44rem]">{children}</div>
    </section>
  );
}

export default async function CaseStudy({ params }: Props) {
  const project = getProject((await params).slug);
  if (!project) notFound();
  const next = projects[(projects.indexOf(project) + 1) % projects.length];
  const facts = [
    ["Type", project.kind],
    ["When", project.period],
    ["Context", project.context],
  ];

  return (
    <article>
      <div className="case-head t-violet">
      <header className="wrap pb-14 pt-36 md:pt-48">
        <p className="mb-8">
          <Link href="/work" className="link label inline-block py-2">
            ← All work
          </Link>
        </p>
        <h1 className="display max-w-[16ch] !text-[clamp(2.6rem,12vw,12rem)]">{project.name}</h1>
        <p className="lede mt-8 text-muted">{project.line}</p>
        <dl className="rule mt-12 grid gap-8 pt-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <dt className="label mb-2">Status</dt>
            <dd className="status" data-status={project.status}>
              {project.status}
            </dd>
          </div>
          {facts.map(([term, value]) => (
            <div key={term}>
              <dt className="label mb-2">{term}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
        {project.links.length > 0 && (
          <div className="mt-10 flex flex-wrap gap-4">
            {project.links.map((l) => (
              <a key={l.href} href={l.href} className="btn btn-solid" target="_blank" rel="noopener noreferrer">
                {l.label} ↗
              </a>
            ))}
          </div>
        )}
      </header>

      <figure className="wrap pb-12">
        <div className="frame">
          {project.image ? (
            <Image {...project.image} alt={project.image.alt} sizes="(min-width: 1440px) 1264px, 92vw" preload />
          ) : (
            <ProjectPlate project={project} />
          )}
        </div>
        <figcaption className="label mt-3">
          {!project.image
            ? "No public interface to show yet"
            : project.status === "Live"
              ? "Captured from the live site, November 2026"
              : "Captured from a development build with sample events"}
        </figcaption>
      </figure>
      </div>

      <div className="wrap section">
        <Block title="The problem">
          <p>{project.problem}</p>
        </Block>
        <Block title="The solution">
          <p>{project.solution}</p>
        </Block>
        <Block title="My part">
          <ul className="space-y-3">
            {project.myPart.map((x) => (
              <li key={x} className="flex gap-4">
                <span className="text-accent" aria-hidden="true">
                  →
                </span>
                {x}
              </li>
            ))}
          </ul>
        </Block>
        <Block title="Built with">
          <ul className="flex flex-wrap gap-2">
            {project.stack.map((x) => (
              <li key={x} className="tag">
                {x}
              </li>
            ))}
          </ul>
        </Block>
        <Block title="Decisions worth noting">
          <div className="space-y-8">
            {project.decisions.map((d) => (
              <div key={d.title}>
                <h3 className="mb-2 text-xl">{d.title}</h3>
                <p className="text-muted">{d.body}</p>
              </div>
            ))}
          </div>
        </Block>
        <Block title="What made it hard">
          <ul className="space-y-4">
            {project.challenges.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
          {project.slug === "allset" && (
            <p className="mt-8">
              <Link href="/engineering#ticket" className="btn">
                Try the failure cases →
              </Link>
            </p>
          )}
        </Block>
      </div>

      <nav className="t-lime" aria-label="Next project">
        <Link href={`/work/${next.slug}`} className="wrap group block py-20" data-cursor="Next">
          <span className="label">Next project</span>
          <span className="h2 font-display mt-4 block font-semibold group-hover:text-accent">{next.name} →</span>
        </Link>
      </nav>
    </article>
  );
}
