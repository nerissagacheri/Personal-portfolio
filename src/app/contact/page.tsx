import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import LocalTime from "@/components/LocalTime";
import PageHead from "@/components/PageHead";
import { profile } from "@/content/profile";

const description = "Contact Nerissa Gacheri, software developer in Nairobi, by email or GitHub.";
export const metadata: Metadata = { title: "Contact", description, alternates: { canonical: "/contact" } };

const big = "link font-display text-[clamp(1.3rem,2.5vw,2.1rem)] font-semibold";

export default function Contact() {
  return (
    <>
      <PageHead
        label="Contact"
        word="Hello"
        em={2.31}
        theme="murram"
        title={
          <>
            Bring me a <span className="em">hard question.</span>
          </>
        }
      >
        I am glad to hear about engineering opportunities, mentorship, collaboration and problems worth solving.
      </PageHead>

      <section className="wrap grid gap-16 py-20 pb-32 lg:grid-cols-2 lg:gap-28" aria-label="Ways to reach me">
        <dl>
          <div className="rule py-8">
            <dt className="label mb-3">Email</dt>
            <dd>
              <a href={`mailto:${profile.email}`} className={`${big} break-all`}>
                {profile.email}
              </a>
            </dd>
          </div>
          <div className="rule py-8">
            <dt className="label mb-3">GitHub</dt>
            <dd>
              <a href={profile.github.url} target="_blank" rel="noopener noreferrer" className={big}>
                {profile.github.handle} ↗
              </a>
            </dd>
          </div>
          <div className="rule py-8">
            <dt className="label mb-3">Where</dt>
            <dd>
              {profile.location}
              <br />
              <span className="text-muted">
                <LocalTime />
              </span>
            </dd>
          </div>
        </dl>
        <div className="reveal">
          <h2 className="h3 mb-10">Write to me</h2>
          <ContactForm />
        </div>
      </section>

      <section className="section t-lime" aria-label="Closing">
        <div className="wrap text-center">
          <p className="h2 font-display reveal mx-auto max-w-[22ch] font-semibold">
            If you teach well, build seriously or need something that has to work, <span className="em">I want to listen.</span>
          </p>
        </div>
      </section>
    </>
  );
}
