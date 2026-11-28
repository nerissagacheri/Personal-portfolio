import type { Project } from "@/content/projects";

const NOTES: Record<string, string[]> = {
  "newbreed-pay": ["order.amount = snapshot", "provider says paid ✓", "screenshot ≠ proof", "audit: append only"],
  retailflow: ["BusinessEvent", "validate()", "execute()  atomic", "apply_effects()"],
  "laundry-system": ["order → garments", "counter → queue", "payment → record", "branch → stock"],
};

/** Typographic cover for work that has no public screenshot. It shows the idea, never a fake interface. */
export default function ProjectPlate({ project }: { project: Project }) {
  const lines = NOTES[project.slug] ?? project.stack.slice(0, 4);
  return (
    <div className="absolute inset-0 flex flex-col justify-between bg-[#120b2e] p-[7%] text-[#fff5e9]" aria-hidden="true">
      <span className="label !text-[#c3badf]">Idea plate · not a screenshot</span>
      <ol className="font-mono text-[clamp(0.75rem,1.5vw,1.1rem)] leading-loose">
        {lines.map((line, i) => (
          <li key={line} style={{ paddingLeft: `${i * 1.25}rem` }}>
            <span className="text-[#ccff4d]">└ </span>
            {line}
          </li>
        ))}
      </ol>
      <span className="font-display text-[clamp(1.5rem,3.2vw,2.75rem)] font-semibold tracking-tight">{project.name}</span>
    </div>
  );
}
