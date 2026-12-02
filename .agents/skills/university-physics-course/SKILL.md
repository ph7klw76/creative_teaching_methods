---
name: university-physics-course
description: Build, upgrade, or repair a substantial university physics course from notes, textbooks, papers, slides, notebooks, or code. Use validated Python models, Manim, Remotion, and local GPU narration with ZONOS3-Mini Jett by default for English. For course websites, use the learner homepage and GitHub README template with integrated H5P, executable JupyterLite labs, and verified GitHub Pages publication as requested.
---

# University Physics Course Production

Implement the requested educational product and deliver working artifacts. Reuse the existing course and validated calculations. For a new narrated course or professional video upgrade, use this production workflow when video is in scope:

**Physics sources → canonical Python model and lesson → Manim and measured local narration → Remotion production → synchronized video, captions and assessment events → confirmed YouTube upload → H5P/Lumi → course website and JupyterLite → verified publication.**

Remotion supplies the editable presentation layer. The scientific model and Manim remain responsible for physical calculations and animations. A narrow repair, lab-only request, or existing approved production pipeline does not require rebuilding every stage.

## Start from the actual project

Inspect repository instructions/status, current default branch, source files, live course, build/deployment configuration and existing verification. Reconcile starter attachments with the current repository; preserve newer improvements. Locate local MP4/WAV masters and animation intermediates, which may intentionally be absent from GitHub. Do not scrape a YouTube upload to replace missing originals; rebuild from documented sources when feasible.

Establish topic, student level, prerequisites, outcomes, scientific sources, licenses, language, duration, available hardware and requested deliverables from the project and conversation. Ask only for missing information that materially affects dependent work, and continue independent work while waiting.

Use project configuration for course metadata, model defaults/units, narration settings, video edition/URLs and repository base path. Keep secrets out of it. Pin working dependencies, models and voices with provenance. Use relative project paths and configurable executable locations. Use the current course's accounts, URLs, physical parameters, lesson timing and verification results.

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

## Local narration and Manim

Reuse an approved narration WAV and its alignment whenever they fit the requested video. When new English narration is needed, use **Zyphra ZONOS3-Mini with Jett** on the **local GPU**, with **Keep as is**, **default pace**, and **Liveliness +3**.

Reuse the **downloaded model weights and ZAC audio codec** for narration and retakes. For WebGPU, reopen Zyphra's local playground in the same browser profile and retain the site's cached assets. Download on first setup or when compatible cached assets are missing. See [WebGPU cache reuse](references/remotion-workflow.md#reuse-the-downloaded-webgpu-weights).

Confirm the GPU backend with a short render before generating the lecture. See [the local narration workflow](references/remotion-workflow.md#default-english-narration) for WebGPU settings, CUDA batch generation from local files, and pronunciation controls. Honor explicit voice or language choices. Use a personal voice only when the speaker has authorized the intended use. If GPU synthesis is unavailable, diagnose the failure, continue independent work, and report the narration blocker.

- Write canonical narration aligned with the lesson: warm university lecturer delivery, curiosity in questions, emphasis on concepts and deliberate reasoning pauses.
- Maintain a topic-specific pronunciation lexicon for names, Greek letters, notation, units and equations. Separate visible scientific spelling from engine-specific spoken forms; preserve canonical spelling in captions.
- Smoke-test the selected voice on a short excerpt that includes ordinary prose, difficult physics terms and a reasoning pause. Check pronunciation, intelligibility, intonation and pacing. Record whether the review used listening or automated checks. Compare loudness-matched samples if the user is choosing a new voice.
- Preserve approved takes and regenerate affected utterances or paragraphs when wording or pronunciation changes. Keep private voice inputs and unpublished raw takes in private storage. Disclose synthesized narration in the handoff.
- Align captions locally to the finished narration WAV. Use its measured speech and deliberate holds to schedule visuals at frame boundaries. Preserve the reasoning pauses and verify downstream cues whenever the audio timing changes.

Fit Manim events to the measured schedule and feed the same timing into Remotion. Do not regenerate successful media solely because another rendering layer was added.

## Remotion production and one authoritative timeline

Read [references/remotion-workflow.md](references/remotion-workflow.md) when building or editing video. It covers the workspace, frame manifest, audio mux, caches, rendering and delivery checks.

Verify eligibility under the **installed Remotion version's license for the actual producer** before production rendering. It is source-available with conditional licensing, not unrestricted OSI open-source software. An individual's eligibility does not establish an institution's eligibility. Do not buy a subscription or use a paid API without authorization; preserve useful independent work while a material licensing input is unresolved.

Distinguish zero-cost use from a stated strict open-source requirement. If the requested licensing constraint conflicts with using Remotion, explain that concrete conflict and resolve the user's choice before dependent production. Do not silently substitute a paid license or describe conditional free use as unrestricted open source.

Keep an editable React/TypeScript workspace with pinned dependencies and commands for preview, baseline comparison, a short sample, full render, stills and verification. Use supported APIs confirmed from installed code and official documentation. Reuse scientific Manim clips and model-derived values, muted beneath a single narration source.

Generate a frame-based event manifest from the canonical lesson, measured narration and editor mapping. Include stable IDs, source/final scene ranges, utterances, word highlights, captions, chapters, question times, prediction holds, answer reveals, review targets, summary and lab invitation. Export H5P, YouTube quiz entries, chapters and captions from that manifest rather than independently editing timestamps.

**Default to a timing-preserving polish for an existing lecture.** Freeze the baseline and verify total frame count, scene boundaries, narration order and every question/review target. Place questions during their intended prediction holds and before answer revelation. Short multiple-choice prompts commonly need 6–10 seconds of reasoning silence; adapt to complexity and the user's requirements. Do not reveal the answer through a highlight, equation or lower third prematurely.

A recut requires an explicit implemented source-to-final frame mapping and regeneration of every dependent timestamp. Otherwise reject unexplained timing drift. Probing total duration alone does not verify all scene/event boundaries; check the render plan and decoded frames around critical beats.

Render and inspect a short comparison before the full lecture. Use readable equation reveals, restrained transitions, concept callouts and a coherent prediction/explanation/computation/application/critique sequence. Derive numbers and physical plots from the validated model; retain units, uncertainty and assumptions. Test mathematical readability at a phone-sized display.

Deliver actual requested media: typically 1920×1080, 30 fps H.264/AAC, limited-range BT.709/yuv420p, quality WAV, SRT/VTT, thumbnail, description, chapter markers and quiz entries. Respect a different requested format. Decode the full file, verify actual metadata, chapter/caption contents, measured loudness/true peak and narration alignment at several points. Report actual results, not only configured values.

## Native H5P and one Watch & Question flow

Read [references/h5p-and-browser-validation.md](references/h5p-and-browser-validation.md) for authoring, real-player tests and the observed adapter, Summary, lazy-iframe and kernel-startup corrections.

Deliver a real native `.h5p` ZIP with valid metadata/content and compatible licensed libraries, plus Lumi-compatible HTML exports when requested. Preserve editable source and library/version/checksum provenance. JSON specifications or custom quizzes are not substitutes for native H5P. Check current compatible upstream code; a Hub bundle can contain an outdated adapter.

Use the confirmed video URL through central configuration. Before upload, test the finished local MP4 in an isolated, ignored H5P preview without replacing the public/native media URL. That preview is not a public hosted fallback or evidence of YouTube availability.

For a lecture and its timed questions, provide **one Watch & Question section** containing the actual H5P player, chapter controls, feedback and review paths. Preserve unrelated practice, lab and assessment sections. Keep standalone practice exports and LMS downloads available without adding a duplicate video step. Rebalance the layout when merging cards.

External chapter buttons must seek the same embedded H5P instance. Support player readiness, queued actions, content-driven iframe sizing, fullscreen and return states. Use documented same-origin or origin-validated supported messaging mechanisms. Include accessible controls, a direct YouTube link and caption downloads. A Remotion preview player does not replace the final standard video used by H5P.

Exercise every authored question on desktop and phone: cross its timestamp in real playback, verify a stable pause, choose a wrong answer, inspect specific feedback, take the review jump, return/reset/retry and score the correct answer. Exercise the complete Summary and continuation too. A mobile control may be an accessible icon rather than visible button text. Test the main embedded lesson and standalone exports separately; a working standalone quiz does not establish video playback.

Keep video access alternatives honest: use a legal separately hosted fallback only when actually configured and tested; offer independent practice when appropriate. Static HTML does not provide LMS authentication or grade persistence. Claim LMS import/reporting only after testing an authorized destination host.

## Course homepage and GitHub README template

Use this structure for a new course website or an interactive lecture added to an existing course site. Apply it to the current course's content, assets, links and verified results.

- **Course homepage.** Open with the course or featured lecture title, one topic-specific prediction or guiding question, and a clear way to start. Make **Watch & Question**, **Model explorer**, and **Python lab** easy to find when those activities are in scope. For an existing multi-chapter course, keep the chapter index and legacy routes accessible and link into the featured lesson from the homepage, index, and related notes.
- **Lecture links.** In GitHub indexes and companion notes, link each published interactive lecture directly to its own verified public HTTPS lesson URL, including the repository prefix and exact lesson path. Use a separately labeled source link for the repository files. Open every added or changed learner link from the GitHub index and the deployed course index to verify it reaches the intended lesson. If a lesson is awaiting deployment, label that status and provide any available source link.
- **Interactive lesson.** Connect the prediction to a model or experiment, one timed **Watch & Question** player with chapter seeks and captions, and a parameter investigation. Include lecture notes or derivations, practice feedback, and a transfer question where they support the learning outcomes. Group each activity with its assumptions, controls, and feedback. Link to the hosted JupyterLite notebook and offer the original `.ipynb` download when the Python lab is included.
- **Root GitHub README.** Start with the course title, a short overview, and prominent **Open the course site**, **Watch the lecture**, and **Launch the Python lab** links for the available activities. Follow with measurable learning outcomes and a chapter index for a multi-topic course. Add a linked source map for the notes, model, timing data, activities, notebook, and workflow, then brief build or preview instructions, verification links, and licenses. Identify unverified or pending links explicitly.

Use semantic HTML, keyboard-operable controls, readable math, useful feedback, reduced-motion support and responsive layouts. Keep engineering details in build/source documentation. Preserve relative asset paths and player origin checks under the exact repository prefix. Version changed configuration and H5P exports. Check navigation, media, exports, and notebook assets at that prefix. Inspect screenshots and overflow at phone, tablet and desktop widths.

## Executable JupyterLite laboratory

Retain working notebook code during presentation upgrades. Map video question IDs to meaningful investigations, parameter changes, independent checks, plots and transfer reasoning. Make the notebook self-contained for the selected desktop and browser kernels; include assumptions, units and interpretation.

For a browser-lab deliverable, execute every code cell in desktop Python and actual browser Pyodide. Test fresh-start initialization, expected kernel selection, package loading, numerical agreement, plot completion and at least one meaningful learner parameter change when in scope. Wait for kernel/package readiness and asynchronous outputs. Notebook screenshots or desktop execution alone do not prove browser execution. Also check the public launch URL after deployment. A desktop-only notebook repair needs the relevant desktop checks and does not introduce a browser-lab obligation.

Explain first-use network dependencies, choosing Python (Pyodide) if prompted and downloading work. Do not promise permanent storage or offline operation without evidence.

## Publication and honest completion

Read [references/publication-and-evidence.md](references/publication-and-evidence.md) when uploading or publishing. Keep YouTube upload, repository publication and Pages deployment as separate operations.

A polished upload creates a **new YouTube ID**; its binary cannot replace the original ID. Deliver the verified upload kit before asking for a necessary final upload approval. Use a supported authenticated uploader when available and authorized. Otherwise give exact local paths and manual Studio steps, then continue all independent work. Do not request passwords/tokens or invent an upload URL.

Validate a supplied new URL through metadata **and actual playback**. Assert the actual embedded source ID, representative polished frames and synchronized events. Keep the old URL for rollback. Once the new upload is confirmed, update common configuration, rebuild native H5P and HTML, test and continue publication if the user's request already authorizes it.

Use a feature branch/PR for substantial upgrades, relevant CI, checked expected heads and normal history-preserving merges within the user's scope. Preserve an existing working Pages workflow unless tested changes are needed. Keep full video rendering local or separately triggered; every Pages push should not render a long lecture. Exclude media masters, model weights, caches, environments, secrets and private records using both ignore rules and a publication allowlist.

For an authorized new GitHub Pages workflow, build and check the site on the feature PR. Deploy the checked artifact from the default branch in the `github-pages` environment with Pages/OIDC permissions, then verify the actual deployment URL in a separate job. Reuse the existing site builder and permalinks, such as Jekyll for an existing Jekyll course. When the Python lab is in scope, add the pinned JupyterLite build under its final Pages prefix. If the Jekyll Docker action leaves an output directory owned by its container user, stage the output in a writable directory before adding the lab. When initial setup is needed, confirm **Settings → Pages → Source → GitHub Actions** through authorized access and report any owner action still required.

Verify the exact final revision's CI/build/deploy and actual public resources. Compare served configuration/export hashes or other distinguishing artifacts with source. Test live integrated video/chapter/quiz behavior and public notebook execution. HTTP 200, an earlier green workflow or a source push alone is insufficient.

Hosted CI may initialize YouTube without streaming. Keep startup/errors, iframe geometry, H5P interactions, layouts and browser-notebook checks mandatory; label startup-only evidence and run separate real streaming checks on an accessible network. Investigate timeouts rather than converting them into passes or broadly suppressing errors.

Maintain machine-readable evidence with revision, timestamp, environment/provenance, exact URL and embedded/standalone context, executed checks, results, artifacts and limitations. Distinguish passed, failed and unexecuted checks, metadata from streaming, original from polished media, and local from public results. Stop owned test browsers/servers.

Handoff: actual render path, editable sources/build commands, timing-delta report, media checks, H5P/lab/browser results, repository/PR/commit, confirmed video URL, successful workflow, live site and specific remaining manual actions. Never claim rendering, synthesis, upload, deployment or LMS reporting that was not observed.
