# Build a university physics course with Codex

[Course design](../README.md#course-design) · [Customise the prompt](https://ph7klw76.github.io/creative_teaching_methods/#university-physics-course) · [Download the skill (ZIP)](https://ph7klw76.github.io/creative_teaching_methods/university-physics-course.zip) · [Read SKILL.md](../.agents/skills/university-physics-course/SKILL.md)

Start with a question a student can investigate. For example, does a pendulum take longer to return if you release it from a larger angle? Build a course around a sequence of questions like this. Each week, ask students to predict a result, test it with a model and defend their explanation using evidence.

## Set up the skill

1. Open your course project in Codex. If you cloned this repository, it already contains the [skill folder](../.agents/skills/university-physics-course).
2. For another project, extract the ZIP and copy the entire `university-physics-course` folder into `.agents/skills/` in the project. Check that `.agents/skills/university-physics-course/SKILL.md`, `agents/openai.yaml` and the four files in `references/` are together inside the skill folder.
3. Add the syllabus, teaching notes and any existing notebooks or approved media. Specify the audience, prerequisites, number of weeks and what students should be able to do by the end. Only include material you have permission to use.

## Copy the original AI prompt

This is the exact starter prompt from [agents/openai.yaml](../.agents/skills/university-physics-course/agents/openai.yaml). [SKILL.md](../.agents/skills/university-physics-course/SKILL.md) contains the full instructions that guide Codex after you invoke the skill.

```text
Use $university-physics-course to build or upgrade my university physics course using validated Python and Manim, local narration, a synchronized Remotion video workflow, integrated H5P and an executable JupyterLite lab; publish and verify the course when I request it.
```

## Add a course brief

Append the example below to the starter prompt, or [create a brief for your own course](https://ph7klw76.github.io/creative_teaching_methods/#university-physics-course). Choose **Customise** to change the example.

```text
Plan a four-week introduction to oscillations and waves for first-year
physics students who know introductory mechanics and calculus. Use my
syllabus, lecture notes and lab sheets. Flag any missing sources.

By the end, students should be able to choose a model, test a prediction
against an independent calculation and explain where the model fails.

Give me a weekly plan that connects each outcome to a prediction, an
activity, feedback and an assessed explanation. Build the pendulum
lesson first. Keep length and gravity fixed. Ask whether a release
from 60 degrees takes longer to return than one from 10 degrees.

Show the same comparison in the video, timed H5P question and Python
lab. Document assumptions and units. Check the nonlinear solution with
independent quadrature. Give students a new angle to investigate.

Deliver a local preview, editable sources and a report of checks run.
Wait for my review before expanding the other weeks or publishing.
```

## Review the course plan

| Week | Prediction and investigation | What to collect |
| --- | --- | --- |
| 1 · Period | Compare two release angles for the same pendulum. Mark a complete return on an angle–time graph. | An annotated graph and a definition of one period. |
| 2 · Approximation | Choose a tolerance and test where the small-angle prediction exceeds it. | A plot of relative error and a defended choice of angle range. |
| 3 · Damping | Predict what happens to successive peaks when damping increases. Compare two simulated traces. | A labelled plot and a distinction between amplitude decay and a change in period. |
| 4 · Waves | Predict how changing a string’s tension affects the arrival time of a pulse. Hold length and linear density fixed. | A new model, its assumptions and an explanation of the measured or simulated delay. |

**Pilot check.** With an ideal 1 m pendulum released from rest under gravity of 9.81 m/s², expect about 2.010 s at 10° and 2.153 s at 60°. These are model predictions. If a student marks the first crossing of the vertical, ask them to compare the position and direction of motion with the release state. See the [lesson design reference](../.agents/skills/university-physics-course/references/interactive-physics-design.md) for the comparison and display checks.

After reviewing the pilot, ask Codex to build the remaining weeks with the same structure. Keep the variables, tests and feedback specific to each topic.

## SIF3008 worked example

**[Open the interactive lecture](https://ph7klw76.github.io/SIF3008/docs/electronic-structure/band-folding-interactive/)** · [Open the lecturer’s walkthrough](https://ph7klw76.github.io/creative_teaching_methods/#sif3008-band-folding)

Kai Lin Woon’s SIF3008 condensed matter physics lecture starts with a question. If we group the same atoms into pairs, does an energy gap open? Ask students to sketch the two branches before showing the explorer.

| Part of the lesson | What to try | What students should explain |
| --- | --- | --- |
| [Watch & Question](https://ph7klw76.github.io/SIF3008/docs/electronic-structure/band-folding-interactive/#watch) | Answer a prediction in the H5P video. Try an incorrect choice and follow the feedback back to the explanation. | Which physical property would have to change for the prediction to hold? |
| [Model explorer](https://ph7klw76.github.io/SIF3008/docs/electronic-structure/band-folding-interactive/#explore) | Set **Chain bond contrast** to 0, then 0.30. Look at the folded branches at the zone edge. | With equal bonds the branches touch. Alternating the hopping strengths to 1.3t and 0.7t opens a gap of 2 × \|1.3t − 0.7t\| = 1.20t, where t is the reference hopping energy. |
| [Python lab](https://ph7klw76.github.io/SIF3008/docs/electronic-structure/band-folding-interactive/#python-lab) | Launch JupyterLite or download the notebook. Use the real-space calculation to check the gap, then try a new contrast. | At a contrast of 0.15, what gap do you predict? Cite a computed result to defend your answer. |

**Instructor check.** At 0.15 the gap is 0.60t. To test whether students can transfer the idea, switch the separate square-lattice model from a 1×1 cell to a 3×3 cell. Nine branches now occupy a ninth of the original zone area. Ask why the normalised density of states stays the same.

**Adapt this design.** Choose one change that only affects how a system is described and another that changes the physics. Have students commit to a prediction, vary a control, then use an independent calculation to explain the difference. The lecture also offers captions, an H5P download and a notebook for reuse.

### Adapt the prompt for a single lecture

```text
Use $university-physics-course to turn my tight-binding notes and lecture
materials into a lesson for third-year physics students.

Learning outcome: explain why doubling the unit cell folds the bands and
why alternating the hopping strengths opens a gap at the zone boundary.

Build one Watch & Question activity that pauses for a prediction and gives
answer-specific feedback and a review link. Build a model explorer and
Python notebook so students can compare uniform and alternating hopping
and check the predicted gap. Use the same validated model for the
explorer, notebook, and visuals.

Deliver a local preview, an editable H5P package, captions, the notebook and
model source, and a report of the checks you ran. Keep this draft local.
```

## Build the lecture around the prediction

| Step | What the instructor reviews |
| --- | --- |
| **Validate the physics** | Write the governing equations, units, assumptions, and parameter ranges. Check the canonical Python model against an analytic result, a limiting case, or a separate calculation. |
| **Prepare the video and captions** | Reuse approved narration. For new narration, the skill prefers local Chatterbox with Kokoro-82M as a fallback. Review voice permissions and technical pronunciation. Use Manim for figures driven by the model and Remotion for video production when needed. |
| **Add timed feedback** | Use the finished narration and video timing for captions, chapters, and H5P questions. Leave time to reason before the reveal, and link each review action to the relevant explanation. Export a native `.h5p` file. |
| **Build the lab** | Use the same model in a downloadable `.ipynb` and a JupyterLite browser lab. Ask students to change a parameter, interpret the result, and test an unfamiliar case. |

## Check the learner experience before sharing

- **Video and H5P.** Play the exact video in the activity on desktop and phone. Cross each question timestamp, choose a wrong answer, use the review link, retry, and complete the Summary when present. Check that the captions and chapter seeks match the finished recording.
- **Python lab.** Run every cell in desktop Python and in the browser's Python (Pyodide) kernel. Change a meaningful parameter and compare the results and plots. Offer the notebook download so students can save their work.
- **Course site or LMS.** Test the intended learner URL, assets, and downloads. If you import H5P into an LMS, verify playback and any score reporting as a student in that LMS. A static site can host practice, but grade reporting requires an LMS integration.
- **Publication.** Once publication is in scope, confirm the video source and test the deployed lesson, player, and lab. Give colleagues the native H5P, notebook and required model files, captions, and editable sources.

To publish a lesson like the example, give Codex the destination repository and the approved video source. Ask it to use the existing site workflow and put **Watch & Question**, the notes, the explorer, practice, and the Python lab on one lesson page. Ask for the exact deployed lesson URL and the results of the learner checks.

See the [video and narration workflow](../.agents/skills/university-physics-course/references/remotion-workflow.md), [H5P and browser validation guide](../.agents/skills/university-physics-course/references/h5p-and-browser-validation.md) and [publication checklist](../.agents/skills/university-physics-course/references/publication-and-evidence.md).
