import type { Metadata } from "next";
import PageHead from "@/components/PageHead";
import WorkIndex from "@/components/WorkIndex";

const description = "Live websites, products in development and systems by Nerissa Gacheri, each labelled with its real status.";
export const metadata: Metadata = { title: "Work", description, alternates: { canonical: "/work" } };

export default function Work() {
  return (
    <>
      <PageHead
        label="Selected work"
        word="Receipts"
        em={3.6}
        theme="lime"
        title={
          <>
            Shipped, in progress, and <span className="em">learned from.</span>
          </>
        }
      >
        Every entry says what stage it is at, who it was built with and which part was mine.
      </PageHead>
      <WorkIndex />
    </>
  );
}
