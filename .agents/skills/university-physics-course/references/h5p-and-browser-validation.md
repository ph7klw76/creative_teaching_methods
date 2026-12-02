# H5P, embedded video and browser-lab validation

Read for native H5P authoring, playback failures, embedded-player tests or JupyterLite execution. The failures below are observed examples. Inspect the actual installed versions before applying a repair.

## Native package and learner behavior

Use Lumi, a genuine H5P authoring host or its compatible open-source server/export libraries. Validate the `.h5p` archive, metadata, `content/content.json`, libraries and licenses. Retain editable parameters and provenance. Keep native content, downloaded package and static HTML consistent through the same generator.

Derive assessment timing and review targets from the authoritative final timeline. Give incorrect choices meaningful scientific feedback and an appropriate review path. Check the combined question/overall/adaptivity feedback for accidental duplication. Test scoring, retries and return from remediation using the real controls; native Interactive Video adaptivity may reset a question automatically when returning from review instead of exposing the standalone Retry button.

When a lecture uses a new narration take, rebuild caption cues and assess question and review times against the finished WAV and its measured alignment. Export SRT/VTT and H5P timings from the same final manifest. In real playback, check that captions follow the revised speech, questions appear during their reasoning holds, and review links land on the intended explanation in the current edition.

Mobile interactions may open through a question launcher and render review/continue actions as accessible icons. Locate their semantic role/name or documented control class rather than relying only on visible text. Verify the actual behavior on phone-sized screens, including scroll, modal closure, fullscreen and returning to playback.

Exercise the final concept Summary through all its statements, score and continuation. Opening a button or submitting earlier questions does not test Summary rendering. Standalone HTML practice is separate from authenticated LMS reporting; test the latter only in a destination the user authorized.

### Observed Summary serialization failure

An H5P.Summary 1.10 renderer called `tip.trim()` while supplied parameters contained an editor-style nested tip object. Its runtime also expected `overallFeedback` as an array. Authoring the expected tip string/feedback array repaired the tested Summary. Inspect the current library's authoring representation, semantics and runtime before adapting this fix. Do not flatten all H5P groups indiscriminately: other libraries require their nested objects.

Rebuild both the native package and static exports after changing the generator. Verify a complete real Summary run and inspect native/Lumi compatibility instead of considering a JSON shape assertion sufficient.

## Video compatibility diagnosis

Collect page/frame JavaScript errors, failed requests, player messages and iframe/wrapper rectangles from the failing page. Check visibility and overlap, not only URL validity, HTTP status, duration metadata or the presence of quiz widgets.

One observed H5P.Video 1.6.66 adapter accessed the private YouTube property `player.g.style`, leaving the frame below its aspect-ratio box. Official 1.6.81 used the documented `player.getIframe()` and repaired that course. Treat these as historical versions, not permanent requirements. Inspect current compatible official upstream code, core requirements, revisions and checksums. Do not invent a version, rename an archive or broadly patch private player internals.

A browser readiness test can time out even when a lazy iframe has initialized: animation-frame polling may be throttled while the frame is offscreen or its dimensions settle. For metadata readiness use bounded timer polling, for example Playwright `waitForFunction(..., {}, {timeout: 60000, polling: 250})`, after confirming the API for the installed test runner. Resolve the actual same-origin frame and assert its real video-source URL/ID matches the active edition. Continue to require visible advancing playback; timer polling is not permission to weaken that assertion.

## Required real-player checks

Use an isolated browser and the exact repository-prefix URLs. Test the integrated Watch & Question page as well as the standalone export:

1. Confirm the actual configured video ID and representative picture belong to the intended edition, not an old video with a new thumbnail.
2. Start through real controls; verify advancing time, visible video and sane iframe geometry, with screenshots.
3. Seek using the parent's chapter control and confirm the embedded H5P player moves to the intended explanation.
4. Seek just before each authored checkpoint and allow playback to cross it naturally. Verify the question appears and time remains stable while paused.
5. Choose a wrong answer, inspect its feedback, take the labelled review jump, check the target, return/reset/retry and answer correctly. Verify score and continuation.
6. Complete the Summary and test responsive/fullscreen states.

Invoking an interaction programmatically or checking timestamp JSON is not evidence of timed delivery. Use the intended tolerance and record actual observed times. During tests, allow native pause/seek events to settle before issuing another play request; do not bypass learner controls to hide a defect.

For pre-upload QA, export a separate ignored preview using a legal local MP4 and owned byte-range server. Do not alter the public/native URL or claim the preview is a public fallback. Record native-MP4 and YouTube results separately.

An observed native-MP4 review jump canceled an in-flight `HTMLMediaElement.play()` promise. If investigation establishes that a specific AbortError is non-fatal in that exact tested phase, record its type, message, context and bounded count separately while retaining every playback/seek/scoring assertion. Prefer fixing the adapter where appropriate. Do not ignore all promise rejections, console errors or timeouts; unrelated errors remain failures. A previous course's count/message does not define a blanket allowance.

## Hosted CI versus streaming

A hosted runner may load the YouTube API, metadata and H5P UI without receiving an advancing media stream. Diagnose the stage and available errors. When independently confirmed real streaming works on an accessible network, keep CI checks for startup/errors, source ID, frame geometry, native interactions, layouts and the executable browser lab. Label CI evidence `startup-only`; run public streaming/quiz checks separately. Do not attribute every timeout to the provider or turn an unexplained failure into a pass.

Version changed configuration and exports, and compare served hashes with the intended build to detect stale assets. Keep current results separate from historical failures; preserve useful failure evidence with its resolution rather than leaving an obsolete failure file as the apparent latest outcome.

## JupyterLite first use and execution

Test a fresh browser context so saved notebooks, outputs and preferred-kernel state do not mask a problem. Wait for the actual indexed notebook, Python/Pyodide kernel and package initialization. A premature Run All action can expose a kernel chooser; select the expected Python (Pyodide) option through the UI and resume. This is different from a numerical failure. Explain the normal first-launch choice to learners rather than prescribing a blind delay.

Run all code cells, wait for the final expected scientific output and asynchronous plots, and fail promptly on a real cell error. Confirm the browser runtime, calculated values, meaningful plot contents and expected output count. Exercise a scientifically useful parameter change and retain the unfamiliar transfer task. Do not suppress computation errors as initialization warnings.

Test desktop execution, the built site's Pyodide execution, and the actual public launch URL after deployment. Check scripts, workers, packages and notebook indexes under the repository subpath. Explain first-use network dependencies and downloading work; do not promise durable/offline storage without implementing and verifying it. Close owned browsers and preview servers.
