/** A simplified model of AllSet's purchase path, based on its written specification and worker code. */
export const NODES = [
  { name: "Buyer's phone", tech: "M-Pesa prompt" },
  { name: "API", tech: "Fastify" },
  { name: "Database", tech: "PostgreSQL" },
  { name: "Outbox relay", tech: "SKIP LOCKED" },
  { name: "Queue + worker", tech: "BullMQ" },
  { name: "The gate", tech: "Crew phone" },
] as const;

export type Step = {
  node: number;
  title: string;
  detail: string;
  code: string;
  order: string;
  ticket: string;
  down?: number;
};

export type Scenario = { id: string; name: string; question: string; steps: Step[]; lesson: string };

const reserve: Step[] = [
  { node: 0, title: "Someone buys a ticket", detail: "The request says what they want. Prices and the organisation are decided by the server, never trusted from the phone.", code: "POST /orders", order: "none", ticket: "none" },
  { node: 1, title: "Hold the seat", detail: "Capacity is reserved with a single guarded update. If nothing is left, no row matches and the order is refused.", code: "… where capacity - sold - held >= qty", order: "pending_payment", ticket: "pending" },
  { node: 2, title: "Save the order and the intention together", detail: "The order, the held seat and an outbox row saying “ask for payment” are committed in one transaction. Nothing external has happened yet.", code: "outbox ← payments.initiate.v1", order: "pending_payment", ticket: "pending" },
];

const pay: Step[] = [
  { node: 3, title: "The relay picks it up", detail: "It reads undispatched rows, skipping any that another relay has locked, and names each job after its outbox row.", code: "for update skip locked", order: "pending_payment", ticket: "pending" },
  { node: 4, title: "A worker asks for payment", detail: "Outside any database transaction, the worker asks the payment provider to send the prompt.", code: "jobId = ob-<row>-<name>", order: "pending_payment", ticket: "pending" },
  { node: 0, title: "The buyer approves", detail: "The provider sends back a result. It is stored as evidence and then verified.", code: "provider_events ← callback", order: "pending_payment", ticket: "pending" },
];

const confirm: Step = { node: 2, title: "Confirm exactly once", detail: "Payment, order and tickets move forward only from their expected states. A new outbox row asks for the tickets to be issued.", code: "… where status = 'pending_payment'", order: "paid", ticket: "valid" };
const issue: Step = { node: 4, title: "Sign and send", detail: "The ticket credential is signed with Ed25519 and delivery is queued.", code: "sign(payload, key)", order: "paid", ticket: "valid, signed" };

export const SCENARIOS: Scenario[] = [
  {
    id: "happy",
    name: "Everything works",
    question: "What is the normal path?",
    steps: [
      ...reserve,
      ...pay,
      confirm,
      issue,
      { node: 5, title: "Welcome in", detail: "At the gate the ticket is checked and marked as used.", code: "redeem(ticket)", order: "paid", ticket: "checked in" },
    ],
    lesson: "Each hand-over is written down before the next one starts.",
  },
  {
    id: "duplicate",
    name: "Paid twice?",
    question: "What if the same payment confirmation arrives again?",
    steps: [
      ...reserve,
      ...pay,
      confirm,
      { node: 0, title: "The same result arrives again", detail: "Networks retry. The second copy must not create a second set of tickets or count the money twice.", code: "callback (again)", order: "paid", ticket: "valid" },
      { node: 2, title: "The guard matches nothing", detail: "The payment is no longer waiting, so the update changes zero rows and the function returns.", code: "rowCount === 0 → return", order: "paid", ticket: "valid" },
    ],
    lesson: "Idempotency lives in the data, so it holds however many times a message arrives.",
  },
  {
    id: "crash",
    name: "The relay crashes",
    question: "What if the process dies between queueing a job and recording it?",
    steps: [
      ...reserve,
      { node: 3, title: "Queued, then silence", detail: "The relay adds the job to the queue and dies before marking the outbox row as dispatched.", code: "queue.add ✓  dispatched_at ✗", order: "pending_payment", ticket: "pending", down: 3 },
      { node: 3, title: "Restart and repeat", detail: "The row still looks undispatched, so it is sent again with the same job id.", code: "jobId = ob-<row>-<name>", order: "pending_payment", ticket: "pending" },
      { node: 4, title: "One job, not two", detail: "The queue already holds that id, so the second add does nothing. The flow continues.", code: "add(existing id) → no-op", order: "pending_payment", ticket: "pending" },
      pay[2],
      confirm,
      issue,
    ],
    lesson: "Assume any step can run again, and make running it again harmless.",
  },
  {
    id: "late",
    name: "Money arrives late",
    question: "What if payment lands after the seat was released?",
    steps: [
      ...reserve,
      ...pay.slice(0, 2),
      { node: 2, title: "The hold expires", detail: "Time runs out, so the order expires and its seat returns to sale.", code: "status → expired, held − qty", order: "expired", ticket: "void" },
      { node: 0, title: "Then the payment succeeds", detail: "The money is real even though the order is no longer waiting for it.", code: "callback: success", order: "expired", ticket: "void" },
      { node: 2, title: "Try for a seat again", detail: "If capacity remains, the order is paid and tickets are issued. If not, it is flagged as a payment exception for follow-up, with the money still on record.", code: "paid | payment_exception", order: "paid, or payment_exception", ticket: "new, or none" },
    ],
    lesson: "Never lose the money, and never issue a ticket without a seat.",
  },
  {
    id: "offline",
    name: "The gate goes offline",
    question: "What if there is no signal at the door?",
    steps: [
      { node: 5, title: "Prepare before it matters", detail: "While connected, the crew phone downloads the list it will need.", code: "download manifest", order: "paid", ticket: "valid" },
      { node: 5, title: "Decide locally", detail: "The signal drops. The phone keeps admitting people from its list and queues every scan.", code: "decide → local queue", order: "paid", ticket: "checked in, locally", down: 1 },
      { node: 1, title: "Reconnect and upload", detail: "Queued scans are sent, and duplicates are detected against everything the server has.", code: "sync(scans)", order: "paid", ticket: "checked in" },
      { node: 2, title: "Conflicts go to a person", detail: "Two offline gates cannot know about each other. If both admitted one ticket, a supervisor reviews it.", code: "conflict → review", order: "paid", ticket: "flagged for review" },
    ],
    lesson: "Some guarantees are impossible. Say which, and design what happens instead.",
  },
];
