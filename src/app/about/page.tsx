import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageHead from "@/components/PageHead";
import portrait from "../../../public/images/nerissa.jpg";

const description = "The story of Nerissa Gacheri, a Computer Science student and software developer in Kenya growing into a software engineer.";
export const metadata: Metadata = { title: "About", description, alternates: { canonical: "/about" } };

const story = [
  {
    title: "I started with what was on the screen.",
    body: "HTML pages, class projects, a first JavaScript exercise. They are still on my GitHub, and I like that they are. Frontend work taught me that a person is on the other side of every layout decision.",
  },
  {
    title: "Then the screen was not enough.",
    body: "Python and Django, databases, authentication. I wanted to know where information goes after someone presses submit, and who is allowed to read it back.",
  },
  {
    title: "Now I am crossing from developer to engineer.",
    body: "To me the difference is responsibility. A developer makes a feature work. An engineer asks what happens when it runs twice, when it half fails, when other people have to maintain it and when a real business depends on it.",
  },
  {
    title: "Intelligent systems pull at me.",
    body: "I build with AI coding agents held to written specifications, and I am exploring how AI can take on real, repetitive work. I want to understand these systems well enough to know when not to trust them.",
  },
];

const log = [
  { when: "April", what: "Commerce front ends", note: "Shop and point-of-sale interfaces." },
  { when: "June", what: "RetailFlow and an interiors business", note: "Django, React and thinking in business events." },
  { when: "July", what: "GSEF, Mnara School, Easywash", note: "Team work, public sites and a laundry counter." },
  { when: "August", what: "Moonlight Schools, a forex bureau", note: "Forms that must send, numbers that must agree." },
  { when: "September", what: "SafariStack, Fountain of Hope", note: "Search, accessibility and stories that need care." },
  { when: "October", what: "AllSet begins", note: "Specification first: tenants, payments, queues." },
  { when: "November", what: "Offline scanning, Newbreed Pay", note: "What stays true when the network does not." },
];

const beliefs = [
  ["Understand before abstracting", "I want to know what a tool does for me before I let it."],
  ["Write the decision down", "A reason that is recorded can be challenged and improved."],
  ["The unhappy path is the design", "Timeouts, duplicates and refusals deserve screens and tests."],
  ["Ship, then look again", "A real user finds what a plan cannot."],
];

export default function About() {
  return (
    <>
      <PageHead
        label="About"
        word="Nega"
        em={2.05}
        theme="blossom"
        title={
          <>
            Curious first. <span className="em">Careful second.</span> Building always.
          </>
        }
      >
        I am Nerissa Gacheri, and I go by Nega. I study Computer Science and build software in Kenya.
      </PageHead>

      <section className="wrap grid items-start gap-14 py-20 pb-32 lg:grid-cols-[5fr_6fr] lg:gap-24" aria-label="My story">
        <figure className="lg:sticky lg:top-28">
          <div className="relative mx-auto aspect-[4/5] max-w-[34rem] overflow-hidden rounded-t-[999px] rounded-b-md border border-line">
            <Image
              src={portrait}
              alt="Nerissa Gacheri laughing outdoors in a denim jacket"
              fill
              preload
              placeholder="blur"
              sizes="(min-width: 1024px) 40vw, 92vw"
              className="object-cover object-[45%_20%]"
            />
          </div>
          <figcaption className="label mt-4 text-center">Nega, mid-laugh</figcaption>
        </figure>
        <ol className="lg:pt-10">
          {story.map((s, i) => (
            <li key={s.title} className="reveal rule py-10">
              <p className="label mb-4 !text-accent">Chapter {i + 1}</p>
              <h2 className="h3">{s.title}</h2>
              <p className="mt-5 max-w-[38rem] text-muted">{s.body}</p>
            </li>
          ))}
          <li className="reveal rule py-10">
            <p className="label mb-4 !text-accent-3">And next</p>
            <h2 className="h3">Problems that are close to home.</h2>
            <p className="mt-5 max-w-[38rem] text-muted">
              I want to build for African conditions as the starting point, and to put technology to work for the
              environment.{" "}
              <Link href="/vision" className="link text-fg">
                Here is how I am thinking about it.
              </Link>
            </p>
          </li>
        </ol>
      </section>

      <section className="section t-lime" aria-labelledby="log">
        <div className="wrap">
          <p className="label reveal mb-6 !text-accent">Build log · 2026</p>
          <h2 id="log" className="h2 reveal max-w-[16ch]">
            A busy year, month by month.
          </h2>
          <ol className="relative mt-16 border-l border-line">
            {log.map((entry, i) => (
              <li key={entry.when} className="reveal relative grid gap-2 pb-10 pl-8 md:grid-cols-[10rem_1fr_1fr] md:gap-8">
                <span
                  className="absolute -left-[7px] top-2 h-[13px] w-[13px] rounded-full border-2 border-accent"
                  style={{ background: i === log.length - 1 ? "var(--accent)" : "var(--bg)" }}
                  aria-hidden="true"
                />
                <span className="label pt-1">{entry.when}</span>
                <h3 className="text-xl leading-snug">{entry.what}</h3>
                <p className="text-muted">{entry.note}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section" aria-labelledby="principles">
        <div className="wrap">
          <h2 id="principles" className="h2 reveal">
            How I want to work
          </h2>
          <ul className="mt-14 grid gap-x-16 md:grid-cols-2">
            {beliefs.map(([title, body]) => (
              <li key={title} className="reveal rule py-8">
                <h3 className="h3">{title}</h3>
                <p className="mt-3 text-muted">{body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section t-violet" aria-labelledby="learning">
        <div className="wrap grid gap-12 md:grid-cols-2">
          <h2 id="learning" className="h2 reveal">
            Still <span className="em">learning</span>, on purpose.
          </h2>
          <dl className="reveal space-y-8">
            <div>
              <dt className="label mb-2">Studying</dt>
              <dd>Computer Science, advanced programming, data structures and algorithms, system design.</dd>
            </div>
            <div>
              <dt className="label mb-2">Also in the toolkit</dt>
              <dd>Python, Django, Angular, JavaScript, TypeScript, C, Dart, Firebase, PostgreSQL, Git.</dd>
            </div>
            <div>
              <dt className="label mb-2">Beyond programming languages</dt>
              <dd>Learning French.</dd>
            </div>
          </dl>
        </div>
      </section>
    </>
  );
}
