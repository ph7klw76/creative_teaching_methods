# Build a physics discovery game

[Customise the master prompt](https://ph7klw76.github.io/creative_teaching_methods/#physics-discovery-game) · [Download the skill](https://ph7klw76.github.io/creative_teaching_methods/physics-discovery-game.zip) · [Read SKILL.md](../../.agents/skills/physics-discovery-game/SKILL.md) · [Master prompt](master-prompt.txt)

**[Play the featured example · The Unknown Universe](https://ph7klw76.github.io/physcis_game/)**. See how a rescue story gives students a reason to test a physical law. In Universe 01, ask pairs to choose a measurement that could rule out their preferred explanation before the ship approaches the beacon. To plan a campaign on your topic, select **Use the example’s format** in the builder. This sets ten missions and cinematic briefings while keeping your topic and teaching notes.

**Start with a decision.** Two plausible models explain the first reading. Give each group just enough time to choose a test and ask, “What could you see that would convince you to give up your favourite explanation?” Record their answers before they take the measurement.

| Try it | Decision | Time to allow |
| --- | --- | --- |
| [The late signal](https://ph7klw76.github.io/creative_teaching_methods/physics-discovery-game/play.html) | Which cable length exposes a timing fault? | 3–5 min |
| [The colour cue](https://ph7klw76.github.io/creative_teaching_methods/physics-discovery-game/cooling.html) | When can a cooling bath trigger a stage effect? | 10 min |
| [The Unknown Universe](https://ph7klw76.github.io/physcis_game/) | Which of two mathematical models can guide a rescue? | One lab or ten missions |

These are suggested timings. The first two examples run directly in a browser. They use simulated data, keep work in the current page and include notebook downloads. Save the notebook before leaving. Share the **play links** with students. The keys below contain spoilers.

## Make your own

1. **Install the skill.** Extract the ZIP. In the project where you want the game built, place the whole folder at `.agents/skills/physics-discovery-game/`. The file `SKILL.md`, its `agents/` metadata and the three `references/` files belong together. If you use a clone of this repository, the skill is already present. Start Codex in that project.
2. **Give it a topic.** In the [game builder](https://ph7klw76.github.io/creative_teaching_methods/#physics-discovery-game), enter a topic such as “the photoelectric effect”. Optionally set the level, time, learning outcome, number of missions, story treatment and constraints. Copy the prompt or save it as text. The builder works locally and sends nothing to an AI service.
3. **Run the prompt.** Paste it into Codex with any course materials you have permission to share. To work without installing the skill, use the [standalone text](master-prompt.txt) in a coding assistant and replace the topic in square brackets. The default is one 30-minute browser mission. The prompt asks for a local build. Give a destination separately if you want publication.
4. **Check the game yourself.** Ask a colleague to play from a fresh tab. Can they say what to change, what to keep fixed, how much a test costs and how to complete the mission? Try an efficient test, an inconclusive one and a wrong prediction. Verify the reference calculations independently and inspect what the notebook preserves.
5. **Collect evidence.** Ask students to hand in their initial claim, a test that could reject it, a reading with units, a revision and a transfer forecast. Discuss why a model can fit without being uniquely established.

### A request you can adapt

```text
Use $physics-discovery-game to build a 30-minute wave optics investigation for
second-year physics students familiar with interference. A lab camera reports
closer fringes. Could the wavelength have changed or the slit separation?
Give each team a choice of measurements and access to a reference laser.
Ask them to justify a test before spending a credit. Reserve a different
fringe order for a blind prediction. Include the plot, an accessible table,
a notebook export and the limits of the optical approximations in the key.
```

For a larger project choose the ten-mission option. Plan the sequence around new scientific decisions such as reversing a field, detecting saturation, identifying an instrumental bias or challenging an approximation. [The Unknown Universe](https://ph7klw76.github.io/physcis_game/) is the reference for campaign structure. Its [screening room](https://ph7klw76.github.io/physcis_game/screening.html) contains the opening, briefings and both possible endings. A cinematic prompt requires an environment capable of making the requested media. Review the actual scenes, captions, licences and physics before showing them.

## Instructor key · The late signal

At 100 m the normal one-way time is 500 ns. The exact reference is 600 ns. A receiver that waits an extra 100 ns and a cable with 20% greater delay per metre both explain it. Hold the receiver, cable type and pulse shape fixed. Neglect dispersion.

With length L in metres, model A predicts 5L + 100 ns and B predicts 6L ns. Spare readings have a **bounded** total error of ±5 ns. Each setting has a scripted reading within that bound. This is a teaching model, with no distributional assumption. The [full worked comparison](../../.agents/skills/physics-discovery-game/references/mission-patterns.md) explains the units and limiting cases.

- Give partners [case 1](https://ph7klw76.github.io/creative_teaching_methods/physics-discovery-game/play.html?case=1) and [case 2](https://ph7klw76.github.io/creative_teaching_methods/physics-discovery-game/play.html?case=2). Cases 1 and 4 use A. Cases 2 and 3 use B. A direct case link repeats the same conditions.
- At 95 m, A gives 575 ns and B gives 570 ns. A reading of 572 ns fits both. At 105 m the 5 ns gap is again inconclusive for the scripted readings. Repeating a weak comparison does not guarantee more precision.
- At 25 m the predictions are 225 and 150 ns. At 175 m they are 975 and 1,050 ns. In both tests the gap is 75 ns, well above twice the bound. A reading of 228 ns at 25 m supports only A among the offered models.
- For 150 m, A gives 850 ns and B gives 900 ns. If both remain plausible, ask for both values and delay the recording. A well-justified decision to wait is a successful outcome. The 120 m practice forecasts are 700 and 720 ns. The first submission remains in the notebook.

The game checks the selected mechanism and nominal delay. It records the original forecasts and optional explanations for discussion. Ask whether an unexpected third mechanism could reproduce these observations and what an independent clock would add.

## Instructor key · The colour cue

This activity was produced in an independent trial of the skill on cooling curves. It uses an exact calibration and bounded simulated probe readings. It assumes a uniform covered bath, steady room air, negligible evaporation, constant heat capacity C and conductance G. The lumped energy balance is C dT/dt = −G(T − R), where R is room temperature. The time constant is C/G. The two quantities cannot be inferred separately from this curve.

The initial excess over room temperature falls from 60 to 48 °C in two minutes. As an independent check, multiply the remaining excess by 0.8 at each two-minute step. Compare that with subtracting 12 °C each time.

| Minutes | Constant drop (°C) | Fixed fraction of the gap (°C) |
| ---: | ---: | ---: |
| 0 | 80 | 80 |
| 2 | 68 | 68 |
| 4 | 56 | 58.4 |
| 6 | 44 | 50.72 |
| 8 | 32 | 44.576 |

At four minutes both models can explain the scripted readings given a ±1.5 °C bound. At six or eight minutes the gap exceeds 3 °C. A new room tests transfer. Starting from 75 °C in 25 °C air, after six minutes the fractional model gives 25 + 50 × 0.8³ = 50.6 °C. The minimum probe reading is 49.1 °C, above the 48 °C threshold. The constant-drop alternative gives 39 °C. With inconclusive evidence, the student enters both forecasts and advises Jo to hold the cue. With evidence for the fractional model alone, they can release it. A practice room starts at 72 °C in 22 °C air. The forecasts are 36 °C and 47.6 °C. Even under the fractional model, a probe could read as low as 46.1 °C, so students should hold the cue.

## Review the reasoning

Use the [six-part formative rubric](../../.agents/skills/physics-discovery-game/references/assessment.md) for a full investigation. For a short class activity, ask for one justified test, one defensible claim about uncertainty and one forecast in a new setting. Compare a lucky guess with a student who correctly explains why more evidence is needed. Give feedback on the difference.

Browser checks and simulated paths establish technical behaviour. They cannot establish gains in critical thinking. To evaluate learning, use a new transfer problem, examine actual student explanations and compare independent ratings with appropriate consent.
