# 18. Build an interactive physics lecture with Codex

[Teaching methods index](../README.md#teaching-methods) · [Open the worked example](https://ph7klw76.github.io/SIF3008/docs/electronic-structure/band-folding-interactive/) · [Read the skill](../.agents/skills/university-physics-course/SKILL.md)

Use the **University Physics Course** skill to turn lecture notes, a model, or an existing video into a lesson where students predict a result, get feedback, and test the same idea computationally. Start with one topic and one learning outcome.

## Try the band-folding lesson as a student

The [SIF3008 band-folding lecture](https://ph7klw76.github.io/SIF3008/docs/electronic-structure/band-folding-interactive/) asks students to distinguish folding the bands by doubling the unit cell from opening a gap by alternating the hopping strengths.

1. In [Watch & Question](https://ph7klw76.github.io/SIF3008/docs/electronic-structure/band-folding-interactive/#watch), answer a timed prediction before the explanation. Try a wrong response and follow the review link.
2. In the [Model explorer](https://ph7klw76.github.io/SIF3008/docs/electronic-structure/band-folding-interactive/#explore), compare uniform and alternating bonds and observe how the dispersion and density of states change.
3. In the [Python lab](https://ph7klw76.github.io/SIF3008/docs/electronic-structure/band-folding-interactive/#python-lab), run the notebook in JupyterLite, change a parameter, and explain the result. The lesson also provides the notebook, captions, and native H5P file for download.

## 1. Open the project and invoke the skill

Clone or download this repository and open its folder as a **local project** in Codex. The skill is already in `.agents/skills/university-physics-course/`. For another project, copy the [entire skill folder](../.agents/skills/university-physics-course), including its references and metadata, into that project's `.agents/skills/` directory. In the desktop composer, select **University Physics Course Builder** from the `@` menu. In Codex CLI, type `$university-physics-course`. [Codex skill discovery](https://learn.chatgpt.com/docs/build-skills#where-codex-loads-local-skills)

Give Codex the course sources, target student level, prerequisites, one measurable outcome, and the files you want back. If you're revising a lecture, provide the editable sources or approved video and narration masters you already have.

### Copyable prompt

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

## 2. Build the lecture around the prediction

| Step | What the instructor reviews |
| --- | --- |
| **Validate the physics** | Write the governing equations, units, assumptions, and parameter ranges. Check the canonical Python model against an analytic result, a limiting case, or a separate calculation. |
| **Prepare the video and captions** | Preserve a usable narration master. For new English narration, the skill defaults to **ZONOS3-Mini Jett** on a local GPU, at default pace with **Liveliness +3**, and reuses the downloaded model and audio codec. Check the pronunciation of technical terms. Use Manim for model-driven figures and Remotion for the final video when needed. |
| **Add timed feedback** | Use the finished narration and video timing for captions, chapters, and H5P questions. Leave time to reason before the reveal, and link each review action to the relevant explanation. Export a native `.h5p` file. |
| **Build the lab** | Use the same model in a downloadable `.ipynb` and a JupyterLite browser lab. Ask students to change a parameter, interpret the result, and test an unfamiliar case. |

## 3. Check the learner experience before sharing

- **Video and H5P.** Play the exact video in the activity on desktop and phone. Cross each question timestamp, choose a wrong answer, use the review link, retry, and complete the Summary when present. Check that the captions and chapter seeks match the finished recording.
- **Python lab.** Run every cell in desktop Python and in the browser's Python (Pyodide) kernel. Change a meaningful parameter and compare the results and plots. Offer the notebook download so students can save their work.
- **Course site or LMS.** Test the intended learner URL, assets, and downloads. If you import H5P into an LMS, verify playback and any score reporting as a student in that LMS. A static site can host practice, but grade reporting requires an LMS integration.
- **Publication.** Once publication is in scope, confirm the video source and test the deployed lesson, player, and lab. Give colleagues the native H5P, notebook and required model files, captions, and editable sources.

To publish a lesson like the example, give Codex the destination repository and the approved video source. Ask it to use the existing site workflow and put **Watch & Question**, the notes, the explorer, practice, and the Python lab on one lesson page. Ask for the exact deployed lesson URL and the results of the learner checks.

For production and verification details, use the [video and narration workflow](../.agents/skills/university-physics-course/references/remotion-workflow.md) and the [H5P and browser validation guide](../.agents/skills/university-physics-course/references/h5p-and-browser-validation.md).
