"use client";

import { useState } from "react";
import { projects, type Status } from "@/content/projects";
import ProjectRow from "./ProjectRow";

const filters: ("All" | Status)[] = ["All", "Live", "In development", "Built, not deployed"];
const count = (f: (typeof filters)[number]) => (f === "All" ? projects.length : projects.filter((p) => p.status === f).length);

export default function WorkIndex() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const shown = projects.filter((p) => filter === "All" || p.status === filter);
  return (
    <section className="wrap py-16 pb-32" aria-label="Projects">
      <div className="mb-10 flex flex-wrap items-center gap-3" role="group" aria-label="Filter by status">
        {filters.map((f) => (
          <button key={f} type="button" className="chip" aria-pressed={filter === f} onClick={() => setFilter(f)}>
            {f} ({count(f)})
          </button>
        ))}
        <p className="sr-only" role="status">
          Showing {shown.length} projects
        </p>
      </div>
      {shown.map((p, i) => (
        <ProjectRow key={p.slug} project={p} heading="h2" eager={i === 0} index={i} />
      ))}
    </section>
  );
}
