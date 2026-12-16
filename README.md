# ScoreUp · Score Your Startup

[Open the dashboard](https://hassanraza-ai.github.io/Score_your_startup/)

A browser-based scorecard for prioritizing startup experiments. Use **Add idea** to start. Each of the eight sample ideas is fictional. Hide them in the workspace menu to compare only your own.

## Scoring

| Category     | Default points | Attributes                                  |
| ------------ | -------------: | ------------------------------------------- |
| Problem      |             24 | Pain severity (13), repeat demand (11)      |
| Market       |             16 | Reachable market (10), timing (6)           |
| Revenue      |             20 | Willingness to pay (12), unit economics (8) |
| Distribution |             15 | Channel access (9), acquisition payback (6) |
| Advantage    |             10 | Switching benefit (6), defensibility (4)    |
| Execution    |             15 | Founder fit (8), feasibility (7)            |

Rate each attribute from 0 to 10 using the scoring anchors. Each has a separate evidence factor. Assumptions get 0.4, research 0.65, tested results 0.85 and proven results 1. Each adjusted rating is `50 + (rating × 10 − 50) × factor`. Take the weighted mean over all enabled attributes for the overall score, or within each category for subscores. Without evidence, extreme claims in either direction move toward the midpoint. Ties share ranks at one decimal place.

The weights and factors are design choices for early-stage comparisons. No model has been trained on outcomes. Interpret the results as a shortlist for validation. Check for deal-breaking risks even if an idea scores well overall. For background on evaluating evidence see [Strategyzer](https://www.strategyzer.com/library/how-strong-is-your-innovation-evidence).

Use **Scoring model** to change point values, set an attribute to zero to disable it, or add a custom one. All ideas use the same model. Until every active attribute has a rating, an idea stays out of the rankings.

The **Compare** view includes a sensitivity check. Pick one category and set a hypothetical percentage to see how ranks change if the other categories split the remaining weight in their existing proportions. This leaves saved weights unchanged.

## Startup roadmap

[Open the roadmap](https://hassanraza-ai.github.io/Score_your_startup/#roadmap) for any idea, including a draft. Each idea has its own ten stages covering opportunity definition, customer discovery, market positioning, demand tests, economics and operations, MVP, launch, retention, growth and resilience. The FlowPilot example includes fictional progress.

Each stage earns up to 5 points for the fraction of completed tasks and 5 more when all tasks are complete and you record evidence and select **Pass checkpoint**. A reopened task reopens the checkpoint without deleting the evidence. Completing a task does not imply the underlying assumption is true. Revisit the linked scorecard when evidence changes.

Use **Full checklist** to review unfinished tasks or upcoming due dates and export all tasks as CSV. The workspace JSON backup includes roadmap notes and decisions. Earlier backups without roadmap data are supported.

Further reading includes [YC Startup School](https://www.startupschool.org/), [Strategyzer’s Test Card](https://www.strategyzer.com/library/validate-your-ideas-with-the-test-card) and the [US Small Business Administration guide](https://www.sba.gov/business-guide/10-steps-start-your-business).

## Data and analytics

The workspace lives in browser local storage on this GitHub Pages origin. Export a JSON backup before clearing site data or changing devices. CSV exports cover the active workspace. JSON includes hidden examples. Treat exports as private. Site storage is shared by origin, so avoid putting secrets in these fields.

The hosted page uses the account's shared analytics preferences and honors Global Privacy Control and Do Not Track. Google Analytics runs in a separate frame reporting the canonical page. The only custom events are `roadmap_view`, `comparison_view`, `scorecard_saved`, `roadmap_task_added`, `roadmap_task_completed` and `roadmap_stage_passed`. These carry no idea IDs, names, task text, scores or notes. Clarity uses masking on the sample dashboard and stops before editing or switching to private data. A footer control manages the shared analytics setting.

## Development

No build step or package install. Serve this folder with `python3 -m http.server 8000`. Run scoring tests with `node --test`. GitHub Pages publishes the root of the gh-pages branch. Update that branch with tested main changes to publish. Files use relative paths.

Inter and Lucide license notices are in assets. The mountain illustration was generated for ScoreUp.
