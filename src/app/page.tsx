import Link from "next/link";
import ChaosMachine from "@/components/chaos/ChaosMachine";
import Hero from "@/components/hero/Hero";
import ProjectRow from "@/components/ProjectRow";
import Pulse from "@/components/Pulse";
import HeroStory from "@/components/scene/HeroStory";
import { projects } from "@/content/projects";

const ribbon = ["Ticketing", "Mobile money", "Offline gates", "School websites", "A summit", "Shop back offices", "Queues", "PostgreSQL"];

export default function Home() {
  const featured = projects.filter((p) => p.featured);
  return (
    <>
      <Hero />

      <div className="marquee t-lime" aria-hidden="true">
        <div className="marquee-track">
          {[...ribbon, ...ribbon].map((word, i) => (
            <span key={i}>{word} ✳</span>
          ))}
        </div>
      </div>

      <section id="break" className="t-ink scroll-mt-0 pb-28 pt-24" aria-labelledby="break-title">
        <div className="wrap">
          <div className="reveal mb-6 flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
            <h2 id="break-title" className="h2 !text-[clamp(2.6rem,5.4vw,5.25rem)]">
              Break my <span className="em">payment system.</span>
            </h2>
            <p className="max-w-[26rem] text-muted">
              It is a busy night and everything that can go wrong will. Switch a defence off and watch who gets hurt.
            </p>
          </div>
          <ChaosMachine />
          <p className="mt-10">
            <Link href="/engineering#ticket" className="link label !text-fg">
              Now follow a single ticket, step by step →
            </Link>
          </p>
        </div>
      </section>

      <HeroStory />

      <section className="section t-cream" aria-labelledby="selected">
        <div className="wrap">
          <h2 id="selected" className="h2 reveal mb-14">
            Real work, <span className="em">honest labels.</span>
          </h2>
          <div className="stack">
            {featured.map((p, i) => (
              <ProjectRow key={p.slug} project={p} index={i} />
            ))}
          </div>
          <p className="mt-10 text-center">
            <Link href="/work" className="btn">
              All {projects.length} projects →
            </Link>
          </p>
        </div>
      </section>

      <section className="section t-murram" aria-labelledby="proof">
        <div className="wrap">
          <h2 id="proof" className="h2 reveal mb-14">
            Don&apos;t take my word. <span className="em">Take the log.</span>
          </h2>
          <Pulse />
        </div>
      </section>

      <section className="section t-violet" aria-labelledby="philosophy">
        <div className="wrap">
          <h2 id="philosophy" className="h2 reveal max-w-[15ch]">
            An engineer in the making, and <span className="em">honest about it.</span>
          </h2>
          <div className="reveal mt-12 grid gap-10 lg:grid-cols-2">
            <p className="lede">I would rather show you how I think than claim I have arrived.</p>
            <div>
              <p className="max-w-[38rem] text-muted">
                So this site labels what is live and what is still being built. A form that cannot send should say so. A
                payment is not real because a screen says it is. A design that cannot guarantee something should state the
                limit and plan for it.
              </p>
              <p className="mt-8">
                <Link href="/about" className="btn">
                  Read the story →
                </Link>
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section t-blossom text-center" aria-labelledby="invite">
        <div className="wrap">
          <h2 id="invite" className="display shout reveal">
            Give me the <span className="em">hard one.</span>
          </h2>
          <div className="reveal mt-12 flex flex-wrap justify-center gap-4">
            <Link href="/contact" className="btn btn-solid">
              Start a conversation
            </Link>
            <Link href="/work" className="btn">
              See the work
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
