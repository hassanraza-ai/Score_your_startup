// The model uses points so changing one priority doesn't require rebalancing the rest by hand.
export const categories = [
  ["Problem", "target", "Customer pain and repeat demand"],
  ["Market", "chart-no-axes-combined", "Reachable demand and timing"],
  ["Revenue", "wallet", "Pricing and sustainable margins"],
  ["Distribution", "waypoints", "Customer access and acquisition efficiency"],
  ["Advantage", "shield-check", "Differentiation and defensibility"],
  ["Execution", "zap", "Team fit and delivery risk"],
];
export const levels = [
  ["Assumption", 0.4, "A guess or analogy"],
  ["Research", 0.65, "Interviews, quotes or credible data"],
  ["Tested", 0.85, "Observed behavior in a pilot or experiment"],
  ["Proven", 1, "Repeated real-world results across customers"],
];
const defaults = [
  [
    "Pain severity",
    13,
    "How costly is the problem for a specific customer?",
    "Minor inconvenience",
    "Meaningful friction",
    "Urgent, expensive failure",
    "Ask five target customers to show the last time this happened. Quantify lost time or money.",
  ],
  [
    "Repeat demand",
    11,
    "How reliably does demand recur or trigger referrals?",
    "Rare, low stakes",
    "Occasional need",
    "Recurring or replenishing",
    "Check whether a second group returns, reorders or refers buyers without reminders.",
  ],
  [
    "Reachable market",
    10,
    "Can the customers you can realistically serve sustain your goals?",
    "Too few viable buyers",
    "Supports a small niche",
    "Room to grow for years",
    "Count buyers in one segment, multiply by realistic annual spend and test a conservative market share.",
  ],
  [
    "Market timing",
    6,
    "Are customer budgets, behavior and technology moving in your favor?",
    "Shrinking or blocked",
    "Stable conditions",
    "Strong adoption tailwind",
    "Find a change that unlocked this opportunity. Check purchasing trends with three budget owners.",
  ],
  [
    "Willingness to pay",
    12,
    "Will the actual buyer pay the price your model needs?",
    "No budget or payer",
    "Budget, price uncertain",
    "Repeat sales at target price",
    "Offer a paid pilot or preorder at your target price. Track payments separately from verbal interest.",
  ],
  [
    "Unit economics",
    8,
    "After direct delivery, support and churn, how much value remains per customer before acquisition?",
    "Loses money per sale",
    "Thin positive margin",
    "Strong, resilient margin",
    "Build a per-customer cost sheet from invoices. Model lower retention and higher service costs.",
  ],
  [
    "Channel access",
    9,
    "How reliably can you reach and convert the right buyers?",
    "No clear route",
    "One plausible channel",
    "Repeatable conversions",
    "Run one small channel test and count qualified leads, conversions and the time to close.",
  ],
  [
    "Acquisition payback",
    6,
    "Can gross profit recover acquisition costs within your cash constraints?",
    "Never pays back",
    "Near cash limit",
    "Quick payback at scale",
    "Include sales time in acquisition costs. Compare payback with retention and available cash.",
  ],
  [
    "Switching benefit",
    6,
    "Is the gain over the best alternative worth the effort to switch?",
    "Worse than status quo",
    "Small net gain",
    "Clearly superior outcome",
    "Run a head-to-head trial against the current workaround and ask customers to decide whether to switch.",
  ],
  [
    "Defensibility",
    4,
    "What protects your advantage as competitors respond?",
    "Trivial to copy",
    "Short head start",
    "Compounding barrier",
    "Identify one advantage that grows with use. Check how quickly an incumbent could reproduce it.",
  ],
  [
    "Founder fit",
    8,
    "Does this team have the insight, skills and access to deliver?",
    "Core skills absent",
    "Some relevant experience",
    "Strong record in this field",
    "Map critical tasks to named owners. Try a short delivery sprint to reveal missing expertise.",
  ],
  [
    "Feasibility",
    7,
    "Can you reach the next proof point within budget, technical and regulatory limits?",
    "Critical blocker",
    "Costly but plausible",
    "Clear, affordable path",
    "Test the riskiest technical or regulatory dependency before building the full product.",
  ],
];
export const criteria = defaults.map(
  ([name, weight, question, low, mid, high, test], i) => ({
    id: "m" + i,
    cat: Math.floor(i / 2),
    name,
    weight,
    question,
    low,
    mid,
    high,
    test,
  }),
);
export const samples = [
  [
    "FlowPilot",
    "B2B SaaS",
    "Automate client onboarding and approvals for small agencies.",
    [10, 9, 8, 7, 9, 9, 9, 8, 9, 7, 10, 9],
    "332233232233",
  ],
  [
    "Verdant",
    "Climate Tech",
    "Help restaurants predict demand and cut food waste.",
    [9, 10, 10, 9, 8, 8, 7, 7, 9, 9, 8, 7],
    "233322222332",
  ],
  [
    "OrbitPay",
    "Fintech",
    "Automate cross-border payouts for remote teams.",
    [9, 8, 8, 8, 10, 9, 7, 8, 8, 7, 7, 6],
    "323233221222",
  ],
  [
    "Luma Health",
    "Health Tech",
    "Coordinate follow-up care between appointments.",
    [9, 9, 8, 8, 7, 6, 7, 6, 9, 10, 7, 6],
    "332212123321",
  ],
  [
    "Stackwise",
    "Developer Tools",
    "Spot cloud cost spikes inside code reviews.",
    [8, 7, 7, 7, 7, 8, 10, 9, 6, 5, 8, 8],
    "221222332122",
  ],
  [
    "Forma",
    "Design Tech",
    "Turn a studio brief into a shared moodboard.",
    [6, 7, 6, 7, 6, 9, 7, 7, 6, 5, 10, 10],
    "121212221133",
  ],
  [
    "Nestly",
    "Proptech",
    "Match first-time renters with compatible housemates.",
    [7, 5, 8, 7, 5, 6, 8, 5, 7, 6, 7, 7],
    "221112211222",
  ],
  [
    "Tempo",
    "Productivity",
    "Plan focus sessions around a changing calendar.",
    [6, 7, 6, 5, 4, 7, 5, 5, 5, 4, 8, 8],
    "110121111222",
  ],
].map(([name, sector, description, ratings, evidence], i) => ({
  name,
  sector,
  description,
  id: "s" + i,
  logo: i,
  sample: true,
  answers: Object.fromEntries(
    ratings.map((v, j) => ["m" + j, [v, +evidence[j]]]),
  ),
}));

export const sum = (xs) => xs.reduce((a, b) => a + b, 0);
export const mean = (xs) => sum(xs) / xs.length;
export function stats(values) {
  if (!values.length) return {};
  const ordered = [...values].sort((a, b) => a - b),
    n = ordered.length,
    avg = mean(values);
  return {
    average: avg,
    median: (ordered[Math.floor(n / 2)] + ordered[Math.floor((n - 1) / 2)]) / 2,
    sd: Math.sqrt(mean(values.map((x) => (x - avg) ** 2))),
    range: ordered[n - 1] - ordered[0],
  };
}
export function score(idea, model) {
  const items = model
    .filter((m) => m.weight > 0)
    .map((m) => {
      const [rating, level = 0] = idea.answers[m.id] || [];
      const raw = rating * 10;
      return {
        ...m,
        rating,
        level,
        raw,
        value: 50 + (raw - 50) * levels[level][1],
      };
    });
  const rated = items.filter((m) => m.rating !== undefined);
  const total = sum(items.map((m) => m.weight));
  const avg = (group, key) =>
    sum(group.map((m) => m[key] * m.weight)) / sum(group.map((m) => m.weight));
  const complete = total > 0 && rated.length === items.length;
  return {
    ...idea,
    items,
    done: rated.length,
    complete,
    total,
    overall: complete ? avg(items, "value") : null,
    raw: complete ? avg(items, "raw") : null,
    tested:
      (100 * sum(rated.filter((m) => m.level >= 2).map((m) => m.weight))) /
      total,
    scores: categories.map((_, i) => {
      const group = items.filter((m) => m.cat === i);
      return group.length && group.every((m) => m.rating !== undefined)
        ? avg(group, "value")
        : null;
    }),
  };
}
export function rank(ideas, model) {
  const sorted = ideas
    .map((i) => score(i, model))
    .sort((a, b) => (b.overall ?? -1) - (a.overall ?? -1));
  return sorted.map((x, i) => ({
    ...x,
    rank: x.complete
      ? sorted.findIndex((y) => y.overall.toFixed(1) === x.overall.toFixed(1)) +
        1
      : null,
  }));
}

/** Hold the relative weights of the other categories constant. */
export function scenario(idea, cat, percent) {
  const others = idea.items.filter((m) => m.cat !== cat);
  const rest =
    sum(others.map((m) => m.weight * m.value)) /
    sum(others.map((m) => m.weight));
  return (percent * idea.scores[cat] + (100 - percent) * rest) / 100;
}
