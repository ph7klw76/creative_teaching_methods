# Designing a puzzle students can settle

Choose the observable first. Write down what each rival predicts at a shared starting condition and at two possible next settings. If every setting favours the same obvious answer, move the opening to an intersection or reduce the initial information. If no allowed test separates the rivals, either change the experiment or make the limit on inference the explicit objective.

## The late signal · a short classroom example

**Briefing.** Two underwater sensors must agree on when an event occurred. Pulses used to take 5 ns per metre of cable. A replacement 100 m link now takes 600 ns. Has the receiver added the same delay to every pulse, or has the whole cable become slower? You can test two spare lengths. Set the correction for a different link before the next recording.

**Teacher model.** Use one-way propagation through a uniform line, fixed electronics and negligible dispersion. The first calibration defines both exact candidate specifications in this deliberately simplified simulation. In nanoseconds with length L in metres, A gives 5L + 100 and B gives 6L. The two propagation speeds are 2.00 × 10⁸ and approximately 1.67 × 10⁸ m/s. The 100 ns term belongs to the receiver. Label the time scale and keep pulse shape, cable type and receiver fixed across trials.

| L (m) | A (ns) | B (ns) | What the comparison can do |
| ---: | ---: | ---: | --- |
| 100 | 600 | 600 | Free reference. Both models agree. |
| 95 | 575 | 570 | With bounded ±5 ns error the possible readings overlap. |
| 25 | 225 | 150 | A short line makes the fixed delay conspicuous. |
| 175 | 975 | 1,050 | A long line reverses which explanation predicts the later arrival. |
| 150 | 850 | 900 | Reserve for the blind forecast. |

Ask “Which length would you spend a test on? What reading would make you abandon your explanation?” Predict both times before measuring. A reading of 572 ns at 95 m fits both. At 25 m a reading of 228 ns fits only A. The evidence distinguishes the offered pair under the stated assumptions. A nonlinear model could still pass through two points.

The absolute separation is |100 − L| ns using the numerical length in metres. At bounded error ±5 ns, gaps strictly larger than 10 ns give disjoint possible readings. At exactly 10 ns a shared endpoint is possible. Treat this as a bound, never a standard deviation. If the reference itself is uncertain, also propagate the resulting parameter uncertainty. In the 150 m transfer ask for the **nominal** delay and the range of a possible reading. The receiver correction is the measured delay to subtract from an arrival time.

For a longer game replace the two known rates with a fit. Invite teams to estimate slope and intercept with repeated readings, investigate a shared clock offset and explain whether the internal electronic delay is identifiable without an independent clock reference. Use a new calibration for a fresh round.

## Transfer the structure, change the evidence

| Topic and stakes | Competing explanations | Test and transfer |
| --- | --- | --- |
| Oscillations · certify a clock | Period independent of amplitude or increasing at wide swings | Compare small and large releases at fixed length. Time multiple complete cycles. Forecast a new amplitude and explain a tolerance for the approximation. |
| Optics · recover an unknown grating | The fringe spacing changed through wavelength or slit separation | At fixed screen distance a single pattern can determine only a ratio under the stated model. Introduce a reference laser of known wavelength. Predict a different fringe order and check the angular domain. |
| Thermal physics · protect a specimen | A different heat leak or a different heat capacity | A cooling curve alone can determine their ratio in a lumped linear model. Add a known heat pulse with quantified losses. Predict a second pulse or identify the missing information. |
| Electromagnetism · align a beam | A constant transverse field contribution or a velocity-dependent one | Measure signed transverse acceleration after reversing velocity, keeping charge and geometry fixed. Forecast a new speed. Do not confuse acceleration with screen displacement over unequal flight times. |
| Quantum physics · detect a barrier | A thinner barrier or a lower one | Compare transmission counts at several calibrated energies and fixed incident counts. Check current normalisation. Request a probability or count interval on a new energy, never the fate of a single particle. |

## Campaign direction

The reference game [The Unknown Universe](https://ph7klw76.github.io/physcis_game/) connects ten labs through a rescue. Its [screening room](https://ph7klw76.github.io/physcis_game/screening.html) shows both endings and contains spoilers. Borrow the design principle. Write original incidents, characters and consequences for the new topic.

In a three-mission version, first distinguish the rival mechanisms. Next add one confounder that challenges the winning explanation. Finally combine earlier evidence to make a decision under a new constraint. For a longer campaign vary the kind of thinking, for example a scaling test, a sign reversal, a limiting case, an inverse problem, a sensitivity study and an experiment that exposes non-uniqueness. Avoid merely increasing numerical difficulty.

A useful briefing ends with a question the equipment can answer. In the success branch show what the forecast enabled. In the recovery branch show the consequence of the miss, name a productive control comparison and let the learner try again. Keep a silent route with the same evidence. In a short activity, two sentences of outcome text can carry this entire function.
