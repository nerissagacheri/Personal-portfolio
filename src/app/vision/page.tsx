import type { Metadata } from "next";
import Link from "next/link";
import PageHead from "@/components/PageHead";
import Canopy from "@/components/vision/Canopy";

const description = "Nerissa Gacheri on African technology, environmental sustainability, AI for real problems and the future she wants to help build.";
export const metadata: Metadata = { title: "Beyond code", description, alternates: { canonical: "/vision" } };

const africa = [
  ["Mobile money is infrastructure", "Payment happens on a phone, with delays, retries and refusals. Software should treat that as normal. AllSet and Newbreed Pay are where I am practising this."],
  ["The network is not a promise", "A shop counter or an event gate cannot stop because the signal did. Offline behaviour belongs in the first design."],
  ["The small business matters", "So much of daily life runs through small shops and service businesses. Tools for them must respect limited time and attention."],
];

const questions = [
  ["Waste", "Could a simple record of what is thrown away help a neighbourhood or a market throw away less?"],
  ["Water and land", "What would a community need to see to act earlier when its water or soil is changing?"],
  ["The cost of computing", "How do I make software that asks less of old phones, small data bundles and power?"],
  ["AI that helps", "Where can AI remove repetitive work, in the languages people actually use, without hiding when it is unsure?"],
  ["The future", "As software starts writing software, which kinds of understanding become more valuable, not less?"],
];

export default function Vision() {
  return (
    <>
      <PageHead
        label="Beyond code · Vision"
        word="Beyond"
        em={3.16}
        theme="violet"
        title={
          <>
            Technology should leave a place <span className="em">better.</span>
          </>
        }
      >
        This page is about direction. Some of it I am practising already. Much of it is ambition, and it is labelled that way.
      </PageHead>

      <section className="section t-cream" aria-labelledby="africa">
        <div className="wrap">
          <p className="label reveal mb-6 !text-accent">Practising now · African innovation</p>
          <h2 id="africa" className="h2 reveal max-w-[18ch]">
            Design for African conditions first, not as an afterthought.
          </h2>
          <ol className="mt-16">
            {africa.map(([title, body], i) => (
              <li key={title} className="layer reveal">
                <span className="label">0{i + 1}</span>
                <h3 className="h3">{title}</h3>
                <p className="text-muted">{body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section t-ink" aria-labelledby="environment">
        <div className="wrap grid items-center gap-14 lg:grid-cols-2">
          <div className="reveal">
            <p className="label mb-6 !text-accent-3">Ambition · Environment</p>
            <h2 id="environment" className="h2">
              Growth that gives something back.
            </h2>
            <p className="mt-8 max-w-[34rem] text-muted">
              I care about the environment I am building in. I do not have an environmental product to show yet, and I
              would rather say so than decorate this page with one that does not exist.
            </p>
            <p className="mt-5 max-w-[34rem] text-muted">
              What I want to bring to it is a habit: start small, measure honestly and let a good rule repeat.
            </p>
          </div>
          <div className="reveal">
            <Canopy />
          </div>
        </div>
      </section>

      <section className="section t-blossom" aria-labelledby="questions">
        <div className="wrap">
          <p className="label reveal mb-6 !text-accent-2">Open questions · Not projects yet</p>
          <h2 id="questions" className="h2 reveal">
            What I want to find out
          </h2>
          <ul className="mt-14">
            {questions.map(([topic, q]) => (
              <li key={topic} className="reveal rule grid gap-3 py-10 md:grid-cols-[14rem_1fr]">
                <h3 className="label pt-2">{topic}</h3>
                <p className="font-display text-[clamp(1.5rem,3.2vw,2.75rem)] font-semibold leading-tight tracking-[-0.025em]">{q}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section t-lime" aria-labelledby="future">
        <div className="wrap max-w-[62rem] text-center">
          <h2 id="future" className="h2 reveal">
            The future I want to help build
          </h2>
          <p className="lede reveal mx-auto mt-10">
            One where more of the systems people in Africa rely on are designed, questioned and maintained by people who
            live with them. I want to be good enough to be one of those people, and to bring others along.
          </p>
          <p className="reveal mt-12">
            <Link href="/contact" className="btn btn-solid">
              Working on one of these? Tell me
            </Link>
          </p>
        </div>
      </section>
    </>
  );
}
