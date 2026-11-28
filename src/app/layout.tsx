import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, IBM_Plex_Mono, Newsreader } from "next/font/google";
import { Cursor, RevealObserver } from "@/components/Effects";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Transitions from "@/components/Transitions";
import XRay from "@/components/XRay";
import { profile, siteUrl } from "@/content/profile";
import "./globals.css";

const display = Bricolage_Grotesque({ subsets: ["latin"], axes: ["wdth"], variable: "--ff-display" });
const serif = Newsreader({ subsets: ["latin"], style: ["normal", "italic"], variable: "--ff-serif" });
const mono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--ff-mono" });

const title = `${profile.name} · Software developer in Nairobi`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: title, template: `%s · ${profile.name}` },
  description: profile.summary,
  authors: [{ name: profile.name }],
  openGraph: { type: "website", siteName: profile.name, title, description: profile.summary, locale: "en_KE" },
  twitter: { card: "summary_large_image", title, description: profile.summary },
};

export const viewport: Viewport = { themeColor: "#4a24e0" };

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  alternateName: profile.nickname,
  description: profile.summary,
  address: { "@type": "PostalAddress", addressLocality: "Nairobi", addressCountry: "KE" },
  email: `mailto:${profile.email}`,
  url: siteUrl,
  sameAs: [profile.github.url],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${serif.variable} ${mono.variable}`}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <head>
        {/* Hide-then-reveal only while scripts work: if the app never starts, the content comes back. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "(function(d){d.classList.add('js');setTimeout(function(){if(!d.dataset.ready)d.classList.remove('js')},3500)})(document.documentElement)",
          }}
        />
      </head>
      <body className="grain">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
        <a href="#main" className="btn btn-solid !fixed left-4 top-4 z-[90] -translate-y-40 focus:translate-y-0">
          Skip to content
        </a>
        <Header />
        <main id="main" tabIndex={-1}>
          {children}
        </main>
        <Footer />
        <XRay />
        <Transitions />
        <Cursor />
        <RevealObserver />
      </body>
    </html>
  );
}
