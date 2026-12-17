---
name: physics-discovery-game
description: Create, adapt or test playable undergraduate physics discovery games on a chosen topic. Use for inquiry missions where students design experiments, distinguish rival explanations, revise models and predict unfamiliar cases. Suitable for a single browser lab or a linked campaign in the style of The Unknown Universe.
---

# Physics discovery game

Make the player's most valuable move a scientific decision. Ask **“What could we measure that would make us change our minds?”** The player should finish able to answer with a particular observation, an uncertainty and a consequence for their model.

**[Play The Unknown Universe](https://ph7klw76.github.io/physcis_game/)** to see an example of the kind of campaign this skill and prompt can create. In the first mission, an unfamiliar gravitational pull makes a beacon approach uncertain. The player chooses measurements, tests rival laws and forecasts what the ship will encounter. Use that pattern for a new story grounded in the requested topic.

## Set the scope

- Use the requested topic, level, outcomes, source material, language, device, time and existing project. If the topic is missing from both the request and the project, ask for it. For a broad topic, choose one consequential puzzle, name the choice and proceed.
- With only a topic, build one complete, local, 30-minute undergraduate browser investigation. Infer reasonable prerequisites and state them. Honour a request for a shorter activity, a design alone or a multi-mission release. For a build, deliver a playable artifact, editable source and checks.
- Start from a physical observation students can recognise. Choose a decision that depends on its explanation. Keep ordinary physics accurate by default. Label a counterfactual law as fictional and give it a consistent model, dimensions, domain and limits. Separate simulated readings from real data.
- [Mission patterns](references/mission-patterns.md) gives worked examples and ways to transfer the design. For an instructor who wants a reusable build request, provide the [master prompt](references/master-prompt.txt).

For a 5–10 minute class activity, a fixed scenario, one controlled comparison, one unseen forecast and an instructor-reviewed explanation can be enough. Keep the initial prediction, a reason to change it and the distinction between uncertainty and error. Supply a short debrief and a second attempt. A full campaign, automated grading and an account system are optional.

## Design the inference before the scenery

1. Write a private model sheet. Specify the quantities, units, reference directions, held conditions, governing relation, observable, approximation regime, confounder, uncertainty source and independent benchmark. Check specialist facts against the supplied materials or authoritative sources. Record provenance and mark assumptions.
2. Find two credible explanations that agree on the opening evidence. Include a familiar approximation, sensor effect or competing mechanism if appropriate. Give each an observable prediction. Let students propose a third model, including one observationally equivalent to a built-in choice. A slider that simply reveals a parameter is a weak investigation.
3. Compute at least one weak test and one affordable discriminating test. Compare predicted separation with the instrument resolution, measurement noise and fitted-parameter uncertainty. If rivals remain indistinguishable, reward an explicit limit on the conclusion and a proposed better measurement. Check this across playable seeds. Avoid rewarding a lucky guess when the data are ambiguous.
4. Reserve a new condition for transfer. It must require the same physics in a new regime or representation. Set aside its controls or cases before play, separate from fitting, hints, the discriminating trial and retries. Test that the opening evidence alone cannot settle the transfer decision.
5. Choose a story that makes that decision matter. Give a specific person a problem, show the anomaly, name the constraint and ask for an actionable forecast. A failed attempt should teach the player what they could test next.

## Implement the learner's path

- **First minute.** Explain the objective, what to vary, what to hold fixed, what to record, the first action and its cost. Show one free baseline and an optional worked interaction on other values. Use the actual button labels. Keep the target equation, hidden constants and solution out of student text, captions, graph labels, accessibility descriptions and pre-submission exports.
- **Explore.** Connect adjustable instruments, a physical picture, a labelled plot, an accessible data table and a notebook to one state. Distinguish readings, predictions, fits and a schematic. Give quantities units and define the uncertainty convention. Support controlled comparisons and useful repeats. Offer residuals, regression or a graphical estimate when relevant. Preserve raw data and point IDs through refits.
- **Commit a test.** Ask for the preferred explanation, a plausible rival and an outcome that would count against the favourite. At an untried setting, record both forecasts and why the student chose that test before making the measurement. Freeze that record. Give feedback on what the reading rules out, including “both still fit” or “neither fits” when justified.
- **Revise.** Preserve the first claim. Have students cite readings to retain, restrict, reject or replace it. Permit a new test when the budget allows. Offer graduated hints about controls, test separation and residuals before showing worked mathematics.
- **Transfer.** Lock the model, then request predictions, units, uncertainty and reasoning on unseen cases. For a full lesson use several cases with different challenges. Collect all forecasts before showing any answers. Compare misses with the announced uncertainty rule. Reveal the physical explanation, assumptions and a remaining alternative in the debrief.
- **Return.** Let the forecast change the story. When plausible models call for different actions, accept conditional forecasts and a justified decision to wait. Check the ending against the evidence available to the player, even when you know which model generated the data. Give a useful recovery route and an optional fresh challenge. Keep the first submitted evidence and grade separate from practice. Let challenge come from better questions, new constraints or fewer hints. Avoid pressure timers, streak losses or rewards for random clicking.

## Make the game trustworthy

Reuse the project's stack. Plain HTML, CSS, JavaScript and SVG can support a compact activity. React, TypeScript, Vite and Three.js are options for a larger spatial game. Keep the physics and scoring independently testable. Use a bounded expression parser if accepting formulae.

- Keep one canonical forward model. Separate ground truth, instrument error and display rounding. Define whether students predict a latent quantity, an expectation, a count distribution or a future noisy reading. For random events, use independent, versioned reproducible streams for worlds, measurements and held-out cases. A plot redraw, resize, hint or narration must never reroll evidence.
- Make experimental cost visible before commitment. Charge once, reserve a path to the model test and transfer, and handle exhaustion without trapping the student. Invalid entries, keyboard focus and changing controls are free. Restore progress where useful and include an explicit restart. Preserve old results when a new seed is requested.
- Use [assessment and checks](references/assessment.md) for scoring, uncertainty, assessment integrity and a first-visit test. Export a readable report with the evidence, model revisions, predictions, feedback and next experiment. Provide a separate instructor key with independent calculations, discussion questions and sample responses. A static client can conceal answers during ordinary play but cannot secure a high-stakes exam.
- Keep all decisions usable by keyboard and touch. Provide visible focus, text equivalents for motion and colour, labelled controls, legible units, reduced motion, useful validation and non-visual descriptions that give equivalent evidence. Preserve access to the mission if audio, video, storage or WebGL fails.

## Scale when requested

For several missions, write a progression of scientific decisions. Introduce one new difficulty at a time, reuse controls and carry a clue or unresolved question forward. A full campaign can include research goals, evidence-based achievements, adaptive scaffolding and a rival constrained to the player's evidence and budget. Label a scripted opponent. Keep difficulty visible and comparable for assessed work.

For cinematic play, give the campaign an original opening and each mission a distinct briefing and two consequential outcomes. Keep each clip within the requested duration, by default under 120 seconds. Show the incident, first experiment and prediction target. Launch the correct briefing from the mission, with skip, replay, captions, transcript and text fallback. Keep spoken and displayed measurements consistent with the model. Check continuity of props, actors and signals across cuts. Use original or licensed assets. Describe synthetic performances accurately. If media production is unavailable, deliver a working in-engine or text path and disclose what remains unrendered.

## Verify and deliver

Run the scientific and gameplay checks. Play the novice, mistaken, efficient and uncertain paths from fresh state using only student instructions. Fix dead ends and misleading feedback, then retest. Inspect phone and desktop layouts and exercise exports. Identify observed results, simulated pilots and untested claims separately. Provide launch instructions, teacher materials, editable sources, tests and specific limitations. When publication is requested, respect the target project and its deployment process, then verify the published revision and a complete live mission.
