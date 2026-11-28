/**
 * A small, deterministic model of a ticket sale under failure, written for this site
 * to show why each defence exists. It is not AllSet's code and not live traffic.
 *
 * The same seed gives every configuration the same bad night, so switching one
 * defence on or off shows only the effect of that defence.
 */
export type Defences = {
  /** Check capacity and take the seat in one guarded update. */
  atomicHold: boolean;
  /** Save "ask for payment" in the same transaction as the order. */
  outbox: boolean;
  /** Name each queued job after its outbox row, so a repeat is ignored. */
  jobIds: boolean;
  /** Confirm only from the "waiting" state, so a replay changes nothing. */
  guardedConfirm: boolean;
};

export type Outcome = "ok" | "soldOut" | "oversold" | "stranded" | "promptedTwice" | "ticketedTwice";

export type Buyer = {
  outcome: Outcome;
  /** Pipeline station where things went wrong: 0 hold, 1 queue, 2 pay, 3 confirm, 4 gate. */
  station: number;
};

export type Settings = {
  buyers: number;
  seats: number;
  /** 0 is a calm night, 1 is the worst one this model produces. */
  hostility: number;
  seed: number;
  defences: Defences;
};

export type Result = { buyers: Buyer[]; counts: Record<Outcome, number>; broken: number };

export const ALL_ON: Defences = { atomicHold: true, outbox: true, jobIds: true, guardedConfirm: true };
export const ALL_OFF: Defences = { atomicHold: false, outbox: false, jobIds: false, guardedConfirm: false };

/** Outcomes that mean somebody was let down. Selling out is a correct answer. */
export const FAILURES: Outcome[] = ["oversold", "stranded", "promptedTwice", "ticketedTwice"];

function random(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function simulate({ buyers, seats, hostility, seed, defences }: Settings): Result {
  const r = random(seed);
  const h = Math.min(1, Math.max(0, hostility));
  const raceRate = 0.75 * h;
  const crashRate = 0.14 * h;
  const duplicateRate = 0.22 * h;
  /** How many other purchases a stale read can miss. */
  const staleBy = Math.round(seats * 0.12);

  const list: Buyer[] = [];
  let held = 0;

  for (let i = 0; i < buyers; i++) {
    // Every buyer draws the same four numbers whatever the defences are.
    const race = r() < raceRate;
    const crash = r() < crashRate;
    const crashAfterQueue = r() < 0.5;
    const duplicate = r() < duplicateRate;

    // 1. Hold a seat. Without an atomic update, a racing request reads an old total.
    const seen = !defences.atomicHold && race ? Math.max(0, held - staleBy) : held;
    if (seen >= seats) {
      list.push({ outcome: "soldOut", station: 0 });
      continue;
    }
    held++;
    const oversold = held > seats;

    // 2. Ask for payment. A crash can lose the request, or repeat it.
    let promptedTwice = false;
    if (crash) {
      if (!defences.outbox) {
        // Nothing durable says the request is still owed.
        list.push({ outcome: "stranded", station: 1 });
        continue;
      }
      if (crashAfterQueue && !defences.jobIds) promptedTwice = true;
    }

    // 3 and 4. The payment result can be delivered twice.
    const ticketedTwice = duplicate && !defences.guardedConfirm;

    if (oversold) list.push({ outcome: "oversold", station: 0 });
    else if (promptedTwice) list.push({ outcome: "promptedTwice", station: 2 });
    else if (ticketedTwice) list.push({ outcome: "ticketedTwice", station: 3 });
    else list.push({ outcome: "ok", station: 4 });
  }

  const counts: Record<Outcome, number> = { ok: 0, soldOut: 0, oversold: 0, stranded: 0, promptedTwice: 0, ticketedTwice: 0 };
  for (const b of list) counts[b.outcome]++;
  return { buyers: list, counts, broken: FAILURES.reduce((sum, f) => sum + counts[f], 0) };
}
