# Evaluate a scientific decision

## Evidence and scoring

Set criteria before the first scored attempt. This example is a **formative** 12-point rubric for a full investigation. Adapt it to the topic, time and instructor goals. Score each row from 0 to 2. Use 1 for partial evidence and give the student the specific observation needed to improve. Separate automatically checked fields from instructor judgements. Show pending rows as pending. Never silently convert them to zeros or a validated measure of intelligence.

| Evidence | 0 | 1 | 2 |
| --- | --- | --- | --- |
| Design and efficiency | Uncontrolled changes | One controlled comparison | A justified high-information test plus repeats or calibration where needed |
| Hypothesis and mathematics | A label without a forecast | One quantitative model with units | Two defensible mechanisms with testable forecasts, units and assumptions |
| Falsification | Decides after seeing the reading | States what would count against the model | Commits a discriminating setting and rejection criterion before observing it |
| Revision and creativity | Changes answer without evidence | Cites a reading or a residual | Uses evidence to retain, restrict or replace a claim and proposes another way to check it |
| Uncertainty | Ignores error | Gives a plausible spread | Justifies the interval and explains whether the evidence distinguishes models |
| Transfer | Missing predictions or fails the announced criteria | Meets one announced criterion | Meets both accuracy and uncertainty criteria on independent cases |

Examples for the late signal. “It is the cable because 600 is large” supplies no test. “I would try a short cable” begins a comparison. “At 25 m I expect 225 ns for receiver delay and 150 ns for slow propagation. With ±5 ns error a reading below 220 ns rules out the specified receiver model. A reading of 180 ns would contradict both” demonstrates a falsifiable test. “At 95 m we got 572 ns, so both remain possible” deserves credit. A correct guess after that test supplies no extra evidence of discrimination.

## Define the target before the score

- State whether the hidden target is a noiseless response or a future reading. Supply units, rounding and a meaningful tolerance. For bounded instrument error, compare feasible intervals. Shared calibration bias persists across repeats. For random scatter, distinguish variability of an observation from uncertainty in a mean.
- For predictions of a central 80% interval [l, u] on a future reading y, one optional interval loss is the width (u − l) plus 10 times the distance of y outside the interval (zero inside). Report this with absolute point error. For y = 12, [11, 13] costs 2, [0, 30] costs 30 and [9, 11] costs 12. Smaller is better. The rule trades width against misses. Never apply this probability score to a hard instrument bound.
- For a 0/1/2 transfer row, predeclare acceptable mean absolute error and mean interval loss in the response units using a validated reference and the noise scale. Award one point for each criterion met. If scales differ, normalise by an announced positive physical scale per case, including near zero. For discrete outcomes score a distribution or count. A few cases cannot establish calibration.
- Keep exploration, test and transfer data distinct. Freeze all answers before revealing any targets. Resist unlimited retries against the same solution. Use transfer cases outside the training sample yet inside the valid regime. Do not demand a unique forecast when even an excellent affordable experiment leaves a range of plausible results.
- Check strong, weak, lucky, ambiguous and adversarial submissions. Repeating one setting, reporting huge intervals or typing more words must not earn full credit. Reward useful replication. A full-credit alternative explanation need not match the simulator's formula when the evidence cannot distinguish them.

## Acceptance checks

1. Calculate references independently of the production routine. Check units, signs, limiting cases, conservation or normalisation as applicable. For a numerical solution compare successively finer steps or tolerances and an independent benchmark at ordinary and extreme settings. Numerical drift should be well below the smallest assessed difference.
2. Replay several seeds in the same order. Confirm that no redraw or hint consumes a measurement. Check budget feasibility, experimental separation and difficulty for every generated class of puzzle. Use validation or bounded rejection sampling for degenerate worlds.
3. In a fresh tab, follow the student-facing instructions alone. Test one efficient path, a plausible misconception, an inconclusive test, invalid numbers, depletion, a corrected forecast and a new round. Check for leaks in plots, hints, exports and accessible descriptions. Check that both a failed and a successful attempt lead somewhere.
4. Verify plots, tables, narration, notebook entries and downloads use the same quantities. Test keyboard-only interaction, narrow touch layouts, text alternatives and reduced motion. Check reload, reset, blocked storage and absent optional media. Include an accessible alternative if a canvas cannot be used.
5. Export the scenario version, seed, controls, units, instrument, raw readings, costs, time order, locked forecasts, revisions, uncertainty rationale, rubric results and next test. Minimise personal data. Check export values against in-game evidence. Keep a concise private teacher key with known limitations.
6. Distinguish numerical checks, browser automation, synthetic students and actual human observations. For a real pilot, have volunteers explain their first decision and complete a new transfer case. Record confusion points and compare independent rubric judgements with consent. Avoid claims of learning gain, fairness or psychometric validity without appropriate evidence.
