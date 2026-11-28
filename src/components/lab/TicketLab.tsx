"use client";

import { useEffect, useState } from "react";
import { NODES, SCENARIOS } from "./scenarios";

export default function TicketLab() {
  const [scenarioId, setScenarioId] = useState(SCENARIOS[0].id);
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const scenario = SCENARIOS.find((s) => s.id === scenarioId) ?? SCENARIOS[0];
  const step = scenario.steps[index];
  const last = index === scenario.steps.length - 1;

  useEffect(() => {
    if (!playing) return;
    const timer = setTimeout(() => {
      setIndex(index + 1);
      if (index + 2 >= scenario.steps.length) setPlaying(false);
    }, 3200);
    return () => clearTimeout(timer);
  }, [playing, index, scenario]);

  const choose = (id: string) => {
    setScenarioId(id);
    setIndex(0);
    setPlaying(false);
  };
  const go = (to: number) => {
    setPlaying(false);
    setIndex(to);
  };
  const visited = new Set(scenario.steps.slice(0, index).map((s) => s.node));

  return (
    <div className="lab">
      <div className="flex flex-wrap gap-2 border-b border-line p-4 md:p-6" role="group" aria-label="Choose what goes wrong">
        {SCENARIOS.map((s) => (
          <button key={s.id} type="button" className="chip" aria-pressed={s.id === scenario.id} onClick={() => choose(s.id)}>
            {s.name}
          </button>
        ))}
      </div>

      <div className="p-4 md:p-8">
        <h3 className="h3 mb-8">{scenario.question}</h3>

        <ol className="lab-map" aria-label="Parts of the system">
          {NODES.map((n, i) => {
            const state = step.down === i ? "down" : step.node === i ? "active" : visited.has(i) ? "done" : "idle";
            return (
              <li key={n.name} className="node" data-state={state} aria-current={step.node === i ? "step" : undefined}>
                <span className="label">0{i + 1}</span>
                <strong>{n.name}</strong>
                <code>{state === "down" ? "unreachable" : n.tech}</code>
              </li>
            );
          })}
        </ol>

        <div className="mt-8 grid gap-8 lg:grid-cols-[7fr_4fr]">
          <div aria-live="polite" className="min-h-[17rem] sm:min-h-[14rem]">
            <p className="label !text-accent">
              Step {index + 1} of {scenario.steps.length} · {NODES[step.node].name}
            </p>
            <h4 className="font-display mt-3 text-2xl font-semibold">{step.title}</h4>
            <p className="mt-3 max-w-[40rem] text-muted">{step.detail}</p>
            {last && <p className="mt-5 border-l-2 border-accent-3 pl-4 italic">{scenario.lesson}</p>}
          </div>
          <dl className="self-start rounded-lg border border-line bg-bg p-5 font-mono text-sm">
            <dt className="label">Running</dt>
            <dd className="mb-4 min-h-10 break-words text-accent-2">{step.code}</dd>
            <dt className="label">Order</dt>
            <dd className="mb-4">{step.order}</dd>
            <dt className="label">Ticket</dt>
            <dd>{step.ticket}</dd>
          </dl>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <button
            type="button"
            className="btn btn-solid min-w-36"
            onClick={() => {
              if (last) setIndex(0);
              setPlaying(!playing);
            }}
          >
            {playing ? "Pause" : last ? "Replay" : "Play"}
          </button>
          <button type="button" className="btn disabled:pointer-events-none disabled:opacity-35" disabled={index === 0} onClick={() => go(index - 1)}>
            ← Back
          </button>
          <button type="button" className="btn disabled:pointer-events-none disabled:opacity-35" disabled={last} onClick={() => go(index + 1)}>
            Next →
          </button>
        </div>
      </div>
    </div>
  );
}
