---
name: university-physics-course
description: Build, upgrade, or repair a substantial university physics course from notes, textbooks, papers, slides, notebooks, or existing code. Use validated Python models, Manim, local narration and Remotion video production, integrated H5P lessons, an executable JupyterLite laboratory, and verified website publication when requested. Apply only the requested parts; a single physics question does not need a course pipeline.
---

# University Physics Course Production

Implement the requested educational product and deliver working artifacts. Reuse the existing course and validated calculations. For a new narrated course or professional video upgrade, use this production workflow when video is in scope:

**Physics sources → canonical Python model and lesson → Manim → measured local narration → Remotion production → synchronized video, captions and assessment events → confirmed YouTube upload → H5P/Lumi → course website and JupyterLite → verified publication.**

Remotion supplies the editable presentation layer. The scientific model and Manim remain responsible for physical calculations and animations. A narrow repair, lab-only request, or existing approved production pipeline does not require rebuilding every stage.

## Start from the actual project

Inspect repository instructions/status, current default branch, source files, live course, build/deployment configuration and existing verification. Reconcile starter attachments with the current repository; preserve newer improvements. Locate local MP4/WAV masters and animation intermediates, which may intentionally be absent from GitHub. Do not scrape a YouTube upload to replace missing originals; rebuild from documented sources when feasible.

Establish topic, student level, prerequisites, outcomes, scientific sources, licenses, language, duration, available hardware and requested deliverables from the project and conversation. Ask only for missing information that materially affects dependent work, and continue independent work while waiting.

Use project configuration for course metadata, model defaults/units, narration settings, video edition/URLs and repository base path. Keep secrets out of it. Pin working dependencies, models and voices with provenance. Use relative project paths and configurable executable locations. Never carry this example course's account, URL, constants, scene count, quiz count, timing or results into a different physics topic.

Preserve attribution and the licenses of source material, libraries, fonts, voices and generated assets. Access to a textbook, recording or private dataset does not itself grant permission to redistribute it.

For substantial existing-course upgrades, use a feature branch or isolated checkout and preserve the working deployment. This skill does not grant external permissions. Honor the user's existing authorization: PR-only requests stop at the PR; authorized conditional publication can continue once the condition is verified. Supplying a missing video URL is a reason to verify and resume the authorized work, not to repeat an already resolved permission question.

## Scientific and educational foundation

Document governing equations, variables, units, constants, assumptions, boundary/initial conditions, parameter domain and physical interpretation before rendering. Distinguish exact expressions, approximations, numerical solutions and empirical claims. Use authoritative textbooks or primary references as appropriate; do not invent citations or experimental data.

Implement one canonical scientific model for the notebook and animation data. Numerically compare any necessary browser JavaScript implementation with it. Convert units at explicit interfaces and handle invalid parameters, singular limits and numerical overflow deliberately.

Choose independent checks suited to the topic:

| Domain | Examples |
|---|---|
| Mechanics | Dimensions, analytic limits, solver convergence and applicable conservation laws |
| Waves/optics | Interface matching, phase conventions, interference limits and energy flux |
| Electromagnetism | Symmetry, boundary conditions, charge conservation and analytic cases |
| Thermal/statistical physics | Normalization, energy balance, equilibrium and model assumptions |
| Quantum mechanics | Appropriate normalization, boundary matching, independent current ratios and unitarity |
| Relativity | Invariants, frame consistency and nonrelativistic limits |

Do not manufacture an independent check by defining one quantity from the identity being checked. Use a separate derivation, boundary solver, numerical method or limiting case across meaningful parameter regimes.

Map each outcome to an explanation, learner action, feedback and evidence of understanding. Include prediction before revelation, mathematical reasoning, computation, critical interpretation and an unfamiliar transfer task when appropriate. Label synthetic data. Quiz completion and a suggested formative threshold do not establish mastery. Keep substantive learning and model limitations visible; decoration must not replace explanation.

## Interactive explanations for undergraduates

When a course website teaches a physical relationship, invite a prediction, let the learner vary a model parameter and ask them to explain what changed. Link the physical picture, graph and accessible readout to the same state. Reveal the equation in terms of quantities the learner can already identify. Distinguish illustrative geometry, model output and measured evidence. When video, H5P and a notebook are in scope, carry the same physical comparison into each.

For a multi-step explanation, define each step's starting state, learner action and observable. A direct link or retry should reproduce the intended comparison. For a large evidence explorer, consider exporting a small case index and loading versioned data on selection. Check that the diagram, plot, text and download refer to the selected case.

Read [Designing an interactive undergraduate physics lesson](references/interactive-physics-design.md) for chapter authoring, renderer choices, instructor routes and scientific display tests. It traces these choices to the INCOGNITA source and includes worked pendulum and wave-optics activities.

## Local narration and Manim

Reuse approved narration and measured alignment for a visual polish unless a scientific or user-requested change requires regeneration. When generating or changing a voice, prefer Chatterbox locally, with Kokoro-82M as the fallback. Verify model/voice licenses at the actual revisions. Use authorized references or licensed stock voices; permission to imitate a named lecturer is not implied.

- Write canonical narration aligned with the lesson: warm university lecturer delivery, curiosity in questions, emphasis on concepts and deliberate reasoning pauses.
- Maintain a topic-specific pronunciation lexicon for names, Greek letters, notation, units and equations. Separate visible scientific spelling from engine-specific spoken forms; preserve canonical spelling in captions.
- For a new voice choice, generate three loudness-matched samples containing ordinary prose and difficult scientific terms. Compare pronunciation, intelligibility, intonation and pacing. Listen when possible; otherwise label perceptual selection provisional. ASR agreement alone does not prove human naturalness.
- Smoke-test synthesis on the available hardware. If Chatterbox cannot run acceptably after a bounded attempt, use the licensed fallback and record why. Cache utterances with configuration/model hashes and seeds where supported; avoid arbitrary sentence cuts or audible seams.
- Measure speech duration and align captions locally. Quantize visual duration to frames without truncating speech. Extend suitable holds rather than indiscriminately speeding up animation or estimating words per minute.

Storyboard each concept around a physical observation or prediction. Use Manim or an editable Remotion scene driven by the validated model to show the relevant behavior in motion before revealing the equation that explains it. Show what to track with labels, units and a clear reference direction. For a static or abstract concept, build up the geometry, state or relationship before introducing its symbolic form. Use the model to drive meaningful changes such as field direction, flux, phase or probability. Reserve camera moves and text motion for directing attention.

Fit Manim events to the measured schedule and feed the same timing into Remotion. Keep the physical motion and equation reveal within the relevant narration beats. Do not regenerate successful media solely because another rendering layer was added.

## Remotion production and one authoritative timeline

Read [references/remotion-workflow.md](references/remotion-workflow.md) when building or editing video. It covers the workspace, frame manifest, audio mux, caches, rendering and delivery checks.

Verify eligibility under the **installed Remotion version's license for the actual producer** before production rendering. It is source-available with conditional licensing, not unrestricted OSI open-source software. An individual's eligibility does not establish an institution's eligibility. Do not buy a subscription or use a paid API without authorization; preserve useful independent work while a material licensing input is unresolved.

Distinguish zero-cost use from a stated strict open-source requirement. If the requested licensing constraint conflicts with using Remotion, explain that concrete conflict and resolve the user's choice before dependent production. Do not silently substitute a paid license or describe conditional free use as unrestricted open source.

Keep an editable React/TypeScript workspace with pinned dependencies and commands for preview, baseline comparison, a short sample, full render, stills and verification. Use supported APIs confirmed from installed code and official documentation. Reuse scientific Manim clips and model-derived values, muted beneath a single narration source.

Generate a frame-based event manifest from the canonical lesson, measured narration and editor mapping. Include stable IDs, source/final scene ranges, utterances, word highlights, captions, chapters, question times, prediction holds, answer reveals, review targets, summary and lab invitation. Export H5P, YouTube quiz entries, chapters and captions from that manifest rather than independently editing timestamps.

**Default to a timing-preserving polish for an existing lecture.** Freeze the released timeline before editing. Keep the frame rate, total frames, scene boundaries, narration alignment, caption cues and chapter starts. For every H5P question, preserve its pause frame, prediction hold, answer reveal and remediation target. Keep visual clues and equations that disclose the answer out of the prediction hold. For new questions, size the reasoning pause to the task.

Compare the final manifest and H5P export against the baseline and report a frame delta for every question and review target. Inspect decoded frames around each pause and reveal, then exercise every question and remediation path in the real player. If a deliberate recut is required, map old events to new frames and regenerate all H5P, YouTube quiz, caption and chapter timings from the same manifest. Report intentional deltas and verify the new timings in playback.

Render and inspect a short comparison before the full lecture. Check that the physical behavior changes as expected across sampled frames, that the visual establishes what the equation will explain, and that both are readable at phone size. Use restrained transitions and concept callouts. Retain units, uncertainty and assumptions from the validated model.

Deliver actual requested media: typically 1920×1080, 30 fps H.264/AAC, limited-range BT.709/yuv420p, quality WAV, SRT/VTT, thumbnail, description, chapter markers and quiz entries. Respect a different requested format. Decode the full file, verify actual metadata, chapter/caption contents, measured loudness/true peak and narration alignment at several points. Report actual results, not only configured values.

## Native H5P and one Watch & Question flow

Read [references/h5p-and-browser-validation.md](references/h5p-and-browser-validation.md) for authoring, real-player tests and the observed adapter, Summary, lazy-iframe and kernel-startup corrections.

Deliver a real native `.h5p` ZIP with valid metadata/content and compatible licensed libraries, plus Lumi-compatible HTML exports when requested. Preserve editable source and library/version/checksum provenance. JSON specifications or custom quizzes are not substitutes for native H5P. Check current compatible upstream code; a Hub bundle can contain an outdated adapter.

Use the confirmed video URL through central configuration. Before upload, test the finished local MP4 in an isolated, ignored H5P preview without replacing the public/native media URL. That preview is not a public hosted fallback or evidence of YouTube availability.

For a lecture and its timed questions, provide **one Watch & Question section** containing the actual H5P player, chapter controls, feedback and review paths. Preserve unrelated practice, lab and assessment sections. Keep standalone practice exports and LMS downloads available without adding a duplicate video step. Rebalance the layout when merging cards.

External chapter buttons must seek the same embedded H5P instance. Support player readiness, queued actions, content-driven iframe sizing, fullscreen and return states. Use documented same-origin or origin-validated supported messaging mechanisms. Include accessible controls, a direct YouTube link and caption downloads. A Remotion preview player does not replace the final standard video used by H5P.

Exercise every authored question on desktop and phone: cross its timestamp in real playback, verify a stable pause, choose a wrong answer, inspect specific feedback, take the review jump, return/reset/retry and score the correct answer. Exercise the complete Summary and continuation too. A mobile control may be an accessible icon rather than visible button text. Test the main embedded lesson and standalone exports separately; a working standalone quiz does not establish video playback.

Keep video access alternatives honest: use a legal separately hosted fallback only when actually configured and tested; offer independent practice when appropriate. Static HTML does not provide LMS authentication or grade persistence. Claim LMS import/reporting only after testing an authorized destination host.

## Executable JupyterLite laboratory and website

Retain working notebook code during presentation upgrades. Map video question IDs to meaningful investigations, parameter changes, independent checks, plots and transfer reasoning. Make the notebook self-contained for the selected desktop and browser kernels; include assumptions, units and interpretation.

For a browser-lab deliverable, execute every code cell in desktop Python and actual browser Pyodide. Test fresh-start initialization, expected kernel selection, package loading, numerical agreement, plot completion and at least one meaningful learner parameter change when in scope. Wait for kernel/package readiness and asynchronous outputs. Notebook screenshots or desktop execution alone do not prove browser execution. Also check the public launch URL after deployment. A desktop-only notebook repair needs the relevant desktop checks and does not introduce a browser-lab obligation.

Explain first-use network dependencies, choosing Python (Pyodide) if prompted and downloading work. Do not promise permanent storage or offline operation without evidence.

Use semantic HTML, keyboard-operable controls, readable math, useful feedback, reduced-motion support and responsive layouts. Keep engineering details in build/source documentation rather than the learning flow. Verify assets, scripts, workers, notebooks, exports, captions and navigation under the exact repository prefix. Version changed configuration and H5P exports; hash the bytes actually served after newline/build transformations. Inspect screenshots and overflow at phone, tablet and desktop widths.

## Publication and honest completion

Read [references/publication-and-evidence.md](references/publication-and-evidence.md) when uploading or publishing. Keep YouTube upload, repository publication and Pages deployment as separate operations.

Give the verified MP4 an edition-specific upload filename and record its SHA-256 alongside the upload kit. A polished upload gets a **new YouTube ID**. Use a supported authenticated uploader when available and authorized. Otherwise give the exact upload path and manual Studio steps, including enabling embedding, then continue independent work. Do not request passwords or tokens or invent an upload URL.

**Gate deployment on the correct upload.** Play the candidate URL in an isolated H5P preview when H5P is in scope. Confirm the player uses the expected ID and the video actually advances. Compare the stream against the final render at two or more recorded timestamps where the editions differ. For an animation revision, include an identifiable change in motion, such as a reversal or a phase shift. Treat title, duration, thumbnail and a new ID as supporting evidence only. Record the URL, timestamps, expected visuals and observations. If the footage differs or playback cannot be verified, keep the current release active and resolve the mismatch or playback blocker before deployment.

Once the edition is verified, update common configuration, rebuild native H5P and HTML, and exercise all timed questions and review paths against the confirmed embed when in scope. Continue deployment within the user's authorized scope. Retain the previous URL for rollback and verify the same edition and learning paths on the live site.

Use a feature branch/PR for substantial upgrades, relevant CI, checked expected heads and normal history-preserving merges within the user's scope. Preserve an existing working Pages workflow unless tested changes are needed. Keep full video rendering local or separately triggered; every Pages push should not render a long lecture. Exclude media masters, model weights, caches, environments, secrets and private records using both ignore rules and a publication allowlist.

Verify the exact final revision's CI/build/deploy and actual public resources. Compare served configuration/export hashes or other distinguishing artifacts with source. Test live integrated video/chapter/quiz behavior and public notebook execution. HTTP 200, an earlier green workflow or a source push alone is insufficient.

Hosted CI may initialize YouTube without streaming. Keep startup/errors, iframe geometry, H5P interactions, layouts and browser-notebook checks mandatory; label startup-only evidence and run separate real streaming checks on an accessible network. Investigate timeouts rather than converting them into passes or broadly suppressing errors.

Maintain machine-readable evidence with revision, timestamp, environment/provenance, exact URL and embedded/standalone context, executed checks, results, artifacts and limitations. Distinguish passed, failed and unexecuted checks, metadata from streaming, original from polished media, and local from public results. Stop owned test browsers/servers.

Handoff: actual render path, editable sources/build commands, timing-delta report, media checks, H5P/lab/browser results, repository/PR/commit, confirmed video URL, successful workflow, live site and specific remaining manual actions. Never claim rendering, synthesis, upload, deployment or LMS reporting that was not observed.
