import type { Metadata } from "next";
import Link from "next/link";
import type { CSSProperties } from "react";
import TicketLab from "@/components/lab/TicketLab";
import ChaosMachine from "@/components/chaos/ChaosMachine";
import PageHead from "@/components/PageHead";

const description = "How Nerissa Gacheri approaches engineering, with an interactive model of what happens when a ticket payment goes wrong.";
export const metadata: Metadata = { title: "Engineering", description, alternates: { canonical: "/engineering" } };

const layers = [
  {
    name: "Frontend",
    question: "Can a hurried person on a small phone finish what they came to do?",
    practice: "Public sites and dashboards in React and Next.js, with attention to accessibility, search and forms that really send.",
    evidence: ["moonlight-schools", "Moonlight Schools"],
    next: "Rendering performance and deeper accessibility testing.",
  },
  {
    name: "Backend and APIs",
    question: "What is the server willing to believe?",
    practice: "Server-side prices and permissions, typed request contracts and consistent error responses.",
    evidence: ["newbreed-pay", "Newbreed Pay"],
    next: "API versioning and designing for other teams to consume.",
  },
  {
    name: "Databases",
    question: "Which rules must survive a bug in my code?",
    practice: "Constraints, triggers, row-level security, integer money and migrations in PostgreSQL.",
    evidence: ["newbreed-pay", "Newbreed Pay"],
    next: "Query planning, indexing strategy and isolation levels.",
  },
  {
    name: "Distributed and event-driven systems",
    question: "What happens if this runs twice, or only half runs?",
    practice: "Transactional outbox, guarded state changes, background workers and offline synchronisation.",
    evidence: ["allset", "AllSet"],
    next: "Observability, load testing and the theory behind consistency.",
  },
  {
    name: "Software design",
    question: "Where should this decision live so that it lives only once?",
    practice: "Business rules kept apart from routes and screens; every business event passing through one validate and execute path.",
    evidence: ["retailflow", "RetailFlow"],
    next: "Recognising when a boundary is premature.",
  },
  {
    name: "Artificial intelligence",
    question: "How would I know if the answer were wrong?",
    practice: "Directing AI coding agents with precise specifications, tests and acceptance criteria; exploring model APIs and automation.",
    evidence: ["allset", "AllSet"],
    next: "Evaluation, retrieval and the foundations of machine learning.",
  },
];

const method = [
  ["Ask", "Who is affected, and what must never happen to them?"],
  ["Model", "Name the things, and the states they may move between."],
  ["Break", "Walk through duplicates, timeouts, refusals and silence."],
  ["Decide", "Choose, and write down why."],
  ["Prove", "Turn the promise into a test."],
];

export default function Engineering() {
  return (
    <>
      <PageHead
        label="Engineering · Thinking"
        word="Break it"
        em={3.4}
        theme="ink"
        title={
          <>
            Then explain <span className="em">why it held.</span>
          </>
        }
      >
        The questions I am learning to ask at each layer, where I have practised them and what I still need to understand.
      </PageHead>

      <section className="wrap pb-28" aria-labelledby="night-title">
        <h2 id="night-title" className="h2 mb-10">
          One bad night, <span className="em">600 buyers.</span>
        </h2>
        <ChaosMachine />
      </section>

      <section id="ticket" className="wrap pb-32" aria-labelledby="lab-title" data-src="components/lab/TicketLab.tsx">
        <div className="reveal mb-12 grid gap-6 lg:grid-cols-2 lg:items-end">
          <h2 id="lab-title" className="h2">
            Follow one ticket.
          </h2>
          <p className="max-w-[34rem] text-muted">
            A model of how{" "}
            <Link href="/work/allset" className="link text-fg">
              AllSet
            </Link>{" "}
            handles a purchase, simplified from its specification and code. It is an explanation you can operate, not
            live traffic.
          </p>
        </div>
        <TicketLab />
      </section>

      <section className="section t-lime" aria-labelledby="method">
        <div className="wrap">
          <h2 id="method" className="h2 reveal">
            How I approach a problem
          </h2>
          <ol className="mt-14 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-5">
            {method.map(([verb, text], i) => (
              <li key={verb} className="reveal rule py-8" style={{ "--delay": `${i * 90}ms` } as CSSProperties}>
                <span className="label !text-accent">0{i + 1}</span>
                <h3 className="h3 mt-4">{verb}</h3>
                <p className="mt-3 text-muted">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section t-cream" aria-labelledby="layers">
        <div className="wrap">
          <h2 id="layers" className="h2 reveal mb-14">
            Six layers, six <span className="em">questions</span>
          </h2>
          {layers.map((l, i) => (
            <article key={l.name} className="layer reveal">
              <span className="label" aria-hidden="true">
                L{i + 1}
              </span>
              <div>
                <h3 className="label mb-3 !text-accent">{l.name}</h3>
                <p className="h3 font-display font-semibold">{l.question}</p>
              </div>
              <dl className="space-y-5">
                <div>
                  <dt className="label mb-1">Practised</dt>
                  <dd>
                    {l.practice}{" "}
                    <Link href={`/work/${l.evidence[0]}`} className="link whitespace-nowrap text-accent-3">
                      {l.evidence[1]} →
                    </Link>
                  </dd>
                </div>
                <div>
                  <dt className="label mb-1">Learning next</dt>
                  <dd className="text-muted">{l.next}</dd>
                </div>
              </dl>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
