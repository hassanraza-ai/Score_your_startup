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

## Data and analytics

The workspace lives in browser local storage on this GitHub Pages origin. Export a JSON backup before clearing site data or changing devices. CSV exports cover the active workspace. JSON includes hidden examples. Treat exports as private. Site storage is shared by origin, so avoid putting secrets in these fields.

The hosted page uses the account's shared analytics preferences and honors Global Privacy Control and Do Not Track. Google Analytics runs in a separate frame reporting the canonical page. Clarity uses masking on the sample dashboard and stops before editing or switching to private data. A footer control manages the shared analytics setting.

## Development

No build step or package install. Serve this folder with `python3 -m http.server 8000`. Run scoring tests with `node --test model.test.mjs`. The site is ready to publish from the repository root with GitHub Pages. Files use relative paths.

Inter and Lucide license notices are in assets. The mountain illustration was generated for ScoreUp.
