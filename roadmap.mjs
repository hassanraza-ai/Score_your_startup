// Keys persist in backups. Do not reorder tasks within a stage without migrating IDs.
export const stages = [
  [
    "focus",
    "Define the opportunity",
    "target",
    0,
    "Choose one customer, one costly problem and one measurable outcome.",
    "Can you identify the buyer, the pain and a concrete improvement worth testing?",
    [
      [
        "Name the first customer segment",
        "Describe a group you can actually reach. Include what triggers their need, the person using the solution and who controls the budget.",
      ],
      [
        "Describe the job and current workaround",
        "Write down what happens today, how often it happens and where time, money or trust is lost.",
      ],
      [
        "Set a measurable outcome",
        "Pick a unit, a starting estimate and a target. For example, cut onboarding from three days to one.",
      ],
      [
        "Agree on founder roles and constraints",
        "Identify who owns sales, delivery and technical decisions. Set a budget and time limit for this first test.",
      ],
      [
        "List the assumptions that could sink the idea",
        "Rank the assumptions by impact and uncertainty. Pick the first one to test and decide what would change your mind.",
      ],
    ],
  ],
  [
    "customers",
    "Customer discovery",
    "users",
    0,
    "Find out how real customers deal with the problem today.",
    "Have independent customers described the same costly problem through specific recent examples?",
    [
      [
        "Recruit a small, varied interview group",
        "Start with five potential users from the target segment. Include people outside your network and someone who chose an alternative.",
      ],
      [
        "Walk through their last real experience",
        "Ask what happened the last time, what they tried, what they paid and who else was involved. Avoid pitching.",
      ],
      [
        "Measure the cost of doing nothing",
        "Record time lost, missed revenue or risk. Separate what you observed from what customers recalled.",
      ],
      [
        "Map the buying decision",
        "Identify the user, buyer and potential blockers. Ask what has prevented them from switching.",
      ],
      [
        "Look for a pattern and counterexamples",
        "Summarize recurring triggers and the strongest negative evidence. Narrow the segment if the problem only affects a subset.",
      ],
    ],
  ],
  [
    "market",
    "Market & positioning",
    "chart-no-axes-combined",
    1,
    "Check whether enough buyers are reachable and give them a reason to switch.",
    "Does a conservative estimate support your goals, and can buyers explain why they would switch?",
    [
      [
        "Size the market from the bottom up",
        "Count eligible buyers using a credible source. Multiply by a realistic annual spend and state your assumptions.",
      ],
      [
        "Choose a reachable starting market",
        "Estimate how many buyers your channels can reach this year, how many could convert and how many you can serve.",
      ],
      [
        "Compare direct and indirect alternatives",
        "Include competitors, spreadsheets, manual work and doing nothing. Compare pricing, trust, switching cost and outcomes.",
      ],
      [
        "Identify a reason to act now",
        "Document a new cost, behavior or technology that makes switching worthwhile. Check that buyers actually care.",
      ],
      [
        "Test a one-sentence value proposition",
        "Show a short claim to target buyers. Ask them to describe who it helps, what changes and why it beats their current approach.",
      ],
    ],
  ],
  [
    "demand",
    "Validate demand",
    "flask-conical",
    2,
    "Test actual commitment before investing in a full product.",
    "Did enough qualified buyers take the action you specified before the test?",
    [
      [
        "Define a demand experiment",
        "Write the target audience, offer, action, time box and pass threshold before starting. Decide when to stop or change the offer.",
      ],
      [
        "Package a pilot at a real price",
        "Specify the deliverable, timing, price and what is still experimental. For a free product, test the payer or another costly commitment.",
      ],
      [
        "Put the offer in front of qualified buyers",
        "Use a demo, landing page or direct outreach. Record the channel and number of eligible people reached.",
      ],
      [
        "Ask for a concrete commitment",
        "Ask for a paid pilot, booked implementation or other meaningful action. Keep expressions of interest separate from commitments.",
      ],
      [
        "Compare conversion with your threshold",
        "Record who committed out of how many, why others declined and whether the result holds outside your warm network.",
      ],
    ],
  ],
  [
    "economics",
    "Business & operations",
    "wallet",
    2,
    "Make the numbers and operating plan work before expanding commitments.",
    "Can you fund and deliver the pilot responsibly under a downside scenario?",
    [
      [
        "Build a per-customer cost model",
        "Subtract fulfillment, infrastructure, support, payment fees, returns and delivery labor from revenue. Include one-off setup costs separately.",
      ],
      [
        "Estimate acquisition payback",
        "Include founder selling time and marketing spend. Compare acquisition cost with gross profit over a conservative customer lifetime.",
      ],
      [
        "Forecast cash and runway",
        "Model monthly collections, fixed costs, taxes, inventory and delayed payments. Include a downside case and a date to revisit spending.",
      ],
      [
        "Check local requirements and ownership",
        "Identify relevant registration, licenses, contracts, IP, taxes, privacy and insurance needs with qualified local help before regulated activity or collecting payments.",
      ],
      [
        "Set up operating controls",
        "Assign responsibility for billing, books, access, data retention and incident handling. Test a transaction, a refund and a recovery process where relevant.",
      ],
    ],
  ],
  [
    "build",
    "Build the MVP",
    "boxes",
    5,
    "Deliver one useful result to a real user with the smallest practical solution.",
    "Did a target user reach the promised outcome safely in a realistic trial?",
    [
      [
        "Define the smallest complete workflow",
        "Write the path from first contact to the promised result. Cut everything that does not help test that path.",
      ],
      [
        "Prototype the riskiest step",
        "Try a manual service, physical sample or clickable prototype. Resolve the biggest feasibility unknown before automating.",
      ],
      [
        "Build a usable first version",
        "Deliver the core workflow and a clear way to get help. Document manual steps and who operates them.",
      ],
      [
        "Test onboarding and failure cases",
        "Watch a target user try the workflow. Check accessibility, consent, privacy, recovery and how a failed delivery is handled.",
      ],
      [
        "Measure time to first value",
        "Record how many users start, how many reach the desired result and how long it takes. Fix the largest source of friction.",
      ],
    ],
  ],
  [
    "launch",
    "Launch & first sales",
    "rocket",
    3,
    "Turn a limited launch into successful customer deliveries.",
    "Did real customers activate and complete a sale or an equivalent value exchange?",
    [
      [
        "Choose a launch audience and target",
        "Define the cohort, primary channel, launch date and target conversions. Limit volume to what you can support.",
      ],
      [
        "Prepare the buying journey",
        "Test the offer, call to action, sign-up or order flow, payment if relevant, welcome message and support handoff.",
      ],
      [
        "Reach out and run founder-led demos",
        "Make personalized offers to likely buyers. Track replies, objections, decisions and reasons for no purchase.",
      ],
      [
        "Onboard the first cohort personally",
        "Watch first use, correct delivery issues quickly and check whether customers achieved the outcome they expected.",
      ],
      [
        "Review the launch funnel",
        "Count prospects, sign-ups, activations, purchases and refunds. Calculate conversion at each step and choose the biggest drop to address.",
      ],
    ],
  ],
  [
    "retention",
    "Retention & fit",
    "heart",
    0,
    "Learn whether customers keep getting value after the first experience.",
    "Do multiple cohorts return, renew, reorder or refer at the rate your business needs?",
    [
      [
        "Define a meaningful return event",
        "Choose a repeat action and a natural usage interval. For a one-time purchase, use a relevant outcome such as referrals or follow-on revenue.",
      ],
      [
        "Track comparable customer cohorts",
        "Group by first use and segment. Compare retention over the same time window and include cohort sizes.",
      ],
      [
        "Talk to retained and lost customers",
        "Ask what value remained, what broke and what they switched to. Separate lack of need from price or service problems.",
      ],
      [
        "Run a focused retention experiment",
        "Change one bottleneck and compare the new cohort with a baseline. Track any trade-offs in support costs or satisfaction.",
      ],
      [
        "Check repeatable value and margin",
        "Compare repeat demand, cancellations and realized contribution with your assumptions. Update the scorecard with actual evidence.",
      ],
    ],
  ],
  [
    "growth",
    "Repeatable growth",
    "trending-up",
    3,
    "Prove that you can acquire more customers without eroding quality or margin.",
    "Can a channel repeatedly bring in retained customers at an affordable cost?",
    [
      [
        "Choose a growth metric tied to value",
        "Pick a measure such as paying teams completing a weekly workflow. Track quality, cost and retention alongside it.",
      ],
      [
        "Run small acquisition tests",
        "Compare a few channels using a fixed spend and time limit. Measure qualified activations and retention, not just clicks.",
      ],
      [
        "Verify channel economics",
        "Include labor, incentives and sales cycles. Compare payback by channel with cash constraints using realized margins.",
      ],
      [
        "Repeat the winning channel",
        "Run another cohort with a larger or different audience. Check whether conversion and retention hold up.",
      ],
      [
        "Document a repeatable playbook",
        "Write down targeting, messaging, handoffs and success thresholds. Ask another person to repeat it and compare outcomes.",
      ],
    ],
  ],
  [
    "scale",
    "Scale & resilience",
    "shield-check",
    4,
    "Increase capacity while protecting customers, cash and your competitive edge.",
    "Can the team support the next growth step with clear limits and a fallback plan?",
    [
      [
        "Stress-test capacity and quality",
        "Model a sharp increase in volume. Identify the first bottleneck, monitoring signal and safe fallback.",
      ],
      [
        "Plan hiring and delegation",
        "Tie new roles to measured bottlenecks. Assign owners, budgets, training and a clear definition of success.",
      ],
      [
        "Choose a financing path",
        "Compare self-funding, customer financing and outside capital against the next milestone. Document the cash gap and trade-offs.",
      ],
      [
        "Review defensibility and concentration",
        "Assess dependence on one channel, supplier or account. Test which advantages strengthen as you grow and mitigate critical dependencies.",
      ],
      [
        "Set the next quarterly review",
        "Set a measurable goal, resource limit and stop condition. Schedule recurring reviews of customer outcomes, cash, risks and what to discontinue.",
      ],
    ],
  ],
].map(([key, title, icon, category, goal, question, rows]) => ({
  key,
  title,
  icon,
  category,
  goal,
  question,
  tasks: rows.map(([title, tip], i) => ({ id: key + "-" + i, title, tip })),
}));

export function planFor(idea) {
  if (idea.roadmap) return idea.roadmap;
  const plan = { tasks: {}, reviews: {}, custom: [] };
  if (idea.sample && idea.id === "s0") {
    for (const task of stages.flatMap((s) => s.tasks).slice(0, 17))
      plan.tasks[task.id] = { done: true };
    [
      "Small agencies lose hours chasing client onboarding forms. Test cutting setup time in half.",
      "Six of eight agency owners showed late approvals from their last project.",
      "Two agency networks reach the initial buyer group. Four owners preferred an automated handoff to email.",
    ].forEach((note, i) => {
      plan.reviews[stages[i].key] = { status: "passed", note };
    });
  }
  return plan;
}

export function roadmapStats(idea) {
  const plan = planFor(idea);
  const phases = stages.map((s) => {
    const tasks = [
      ...s.tasks,
      ...plan.custom.filter((t) => t.stage === s.key),
    ].map((t) => ({ ...t, ...plan.tasks[t.id] }));
    const done = tasks.filter((t) => t.done).length;
    const review = plan.reviews[s.key] || {};
    const passed =
      done === tasks.length &&
      review.status === "passed" &&
      !!review.note?.trim();
    return {
      ...s,
      tasks,
      done,
      review,
      passed,
      points: (5 * done) / tasks.length + (passed ? 5 : 0),
    };
  });
  const current = phases.findIndex((s) => !s.passed);
  return {
    phases,
    current: current === -1 ? phases.length - 1 : current,
    done: phases.reduce((n, s) => n + s.done, 0),
    count: phases.reduce((n, s) => n + s.tasks.length, 0),
    passed: phases.filter((s) => s.passed).length,
    points: phases.reduce((n, s) => n + s.points, 0),
  };
}

export function validPlan(plan) {
  if (plan === undefined) return true;
  const str = (v, n) => typeof v === "string" && v.length <= n;
  const obj = (v) => v && typeof v === "object" && !Array.isArray(v);
  const only = (o, keys) =>
    obj(o) && Object.keys(o).every((k) => keys.includes(k));
  const stageKeys = stages.map((s) => s.key);
  if (
    !obj(plan) ||
    !Array.isArray(plan.custom) ||
    !obj(plan.tasks) ||
    !obj(plan.reviews)
  )
    return false;
  const ids = new Set(stages.flatMap((s) => s.tasks.map((t) => t.id)));
  for (const task of plan.custom) {
    if (
      !only(task, ["id", "title", "tip", "stage"]) ||
      !str(task.id, 48) ||
      !/^u-[a-f0-9-]+$/.test(task.id) ||
      ids.has(task.id) ||
      !stageKeys.includes(task.stage) ||
      !str(task.title, 120) ||
      !task.title.trim() ||
      !str(task.tip, 500)
    )
      return false;
    ids.add(task.id);
  }
  return (
    Object.entries(plan.tasks).every(
      ([key, t]) =>
        ids.has(key) &&
        only(t, ["done", "note", "date"]) &&
        (t.done === undefined || typeof t.done === "boolean") &&
        str(t.note ?? "", 1200) &&
        (!t.date || (str(t.date, 10) && /^\d{4}-\d{2}-\d{2}$/.test(t.date))),
    ) &&
    Object.entries(plan.reviews).every(
      ([key, r]) =>
        stageKeys.includes(key) &&
        only(r, ["status", "note"]) &&
        ["passed", "revise", "pause", "open"].includes(r.status) &&
        str(r.note, 1600),
    )
  );
}

export function csvText(rows) {
  return (
    "\uFEFF" +
    rows
      .map((row) =>
        row
          .map(
            (v) =>
              `"${String(v ?? "")
                .replace(/^\s*[+=@\-\t\r]/, "'$&")
                .replaceAll('"', '""')}"`,
          )
          .join(","),
      )
      .join("\r\n")
  );
}
