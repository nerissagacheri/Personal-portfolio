import assert from "node:assert/strict";
import { test } from "node:test";
import { ALL_OFF, ALL_ON, simulate, type Defences } from "../src/components/chaos/sim.ts";

const night = (defences: Defences, seed = 1, hostility = 1) =>
  simulate({ buyers: 600, seats: 420, hostility, seed, defences });

test("with every defence on, nobody is let down, on a thousand different nights", () => {
  for (let seed = 1; seed <= 1000; seed++) assert.equal(night(ALL_ON, seed).broken, 0, `seed ${seed}`);
});

test("with every defence on, exactly the available seats are sold", () => {
  const { counts } = night(ALL_ON);
  assert.equal(counts.ok, 420);
  assert.equal(counts.soldOut, 180);
});

test("every buyer ends in exactly one outcome", () => {
  const { counts, buyers } = night(ALL_OFF);
  assert.equal(buyers.length, 600);
  assert.equal(Object.values(counts).reduce((a, b) => a + b, 0), 600);
});

test("each defence is the only thing standing between its failure and the buyer", () => {
  const cases = [
    ["atomicHold", "oversold"],
    ["outbox", "stranded"],
    ["jobIds", "promptedTwice"],
    ["guardedConfirm", "ticketedTwice"],
  ] as const;
  for (const [defence, failure] of cases) {
    const { counts, broken } = night({ ...ALL_ON, [defence]: false });
    assert.ok(counts[failure] > 0, `removing ${defence} should cause ${failure}`);
    assert.equal(broken, counts[failure], `removing ${defence} should cause nothing else`);
  }
});

test("a calm night breaks nothing, even undefended", () => {
  assert.equal(night(ALL_OFF, 3, 0).broken, 0);
});

test("the same seed always produces the same night", () => {
  assert.deepEqual(night(ALL_OFF, 9), night(ALL_OFF, 9));
});
