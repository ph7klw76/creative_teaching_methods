# Remotion production and synchronization

Read for a new lecture render or a substantial video upgrade. Adapt paths and commands to the actual repository; the layout below is a useful contract, not a mandatory migration.

## Production contract

| Component | Responsibility |
|---|---|
| Canonical Python model | Equations, constants, physical plots and independent checks |
| Lesson/narration source | Scientific narrative, spoken notation and learning outcomes |
| Finished narration WAV and alignment | Measured utterance durations, reasoning holds and word cues for the final timeline |
| Manim | Scientifically correct animation intermediates |
| Event manifest | Source/final frame mapping and all downstream publication times |
| React/TypeScript composition | Typography, equation reveals, transitions, prediction cards and layout |
| Delivery mux/verifier | Final picture, one narration mix, captions, chapters and executed signal checks |

Inspect local masters before regenerating them. Record media filenames, sizes and hashes without embedding private absolute paths. If inputs are missing, attempt the documented reproducible build when feasible; report a concrete blocker while completing independent code/tests. Do not treat a previously reported render as evidence that the file still exists.

Use a separate dependency environment when neural speech, Manim and production dependencies conflict. Pin a tested Remotion/React/TypeScript combination and lock transitive dependencies. Confirm the actual supported media, renderer and caption APIs from installed code and official documentation. For example, use `Video` from `@remotion/media` when supported by the selected version. Do not copy a historical version or API blindly.

Remotion licensing is version- and producer-dependent. Read the installed license and current official terms for that version/use. Record the eligibility basis and relevant notices; do not infer institutional eligibility from an individual case or describe the dependency as unrestricted open source. Continue independent work while a required eligibility answer is pending, within what that license permits.

Resolve a stated strict open-source constraint if it conflicts with Remotion's actual license. Zero-cost eligibility and libre/OSI licensing are different questions. If the user explicitly requests both incompatible conditions, explain the conflict and ask which production approach they prefer; do not purchase a license or silently replace the requested workflow.

## Default English narration

Use the Apache 2.0 ZONOS3-Mini weights and **Jett**, the energetic English preset (`Jett_en-energetic_M_1`). Aim for crisp articulation at a measured pace, with extra energy on the question or result. [Model card](https://huggingface.co/Zyphra/ZONOS3-Mini) · [Preset list](https://huggingface.co/Zyphra/ZONOS3-Mini/blob/main/gguf/voices/README.md)

**WebGPU.** Open the local playground in a WebGPU-capable browser. Reuse the profile that holds the [downloaded weights](#reuse-the-downloaded-webgpu-weights) when available. In **Cast**, select **Jett → Keep as is**, leave **Pace** at its default, and set **Liveliness** to **+3**. Confirm the connection panel says the engine runs in this browser on the graphics card. Render a representative passage with **Speak** and use **Export A as WAV**. For a script, save this voice to the cast and assign it to the lines in **Direct**. Verify the exported WAV before using it as a narration master. [Local playground](https://zyphra.com/zonos3-mini/localplayground) · [Studio workflow](https://github.com/Zyphra/ZONOS3-Mini/blob/main/docs/guide.md#zonos-voice-studio)

**CUDA batch generation.** Use Zyphra's CUDA-enabled GGML `zonos3-server` for native batch synthesis. Reuse the project's recorded local model directory and pinned revision when present. Point the server at the local GGUF backbone with its compatible decoder and steering bundle (`steer.gguf`), and start it with `--gpu` and `--tts-default-voices-dir` pointing to the local bundled voices root. Verify the startup log names the CUDA backend and intended GPU, since `--gpu` can fall back to CPU. Resolve Jett through `GET /v2/speakers` and confirm the liveliness direction in `GET /v2/controls`. For each stable utterance ID, send its speech text to the local `POST /v2/generate` endpoint with Jett's ID in `speaker_embedding_id`, `speaker_mode: "reference"`, `controls: {"expressive.expressive": 3}` with the documented steering bundle, `stream: false`, `format: "wav"`, and a recorded seed. Leave pace at default and audition a take before queuing the lecture. [Native GPU server and API](https://github.com/Zyphra/ZONOS3-Mini/blob/main/servers/ggml/README.md)

Keep equations and eponyms in canonical form in the lesson and captions. In the speech input, expand symbols into spoken forms such as “omega times tau” for `ωτ`. If a name still needs correction, use a reviewed phonetic respelling in the playground. For explicit IPA, use a compatible checkpoint and verify the runtime advertises pronunciation input before adding phoneme tokens. Record the GPU and backend, runtime version or browser bundle, model revision and hashes when available, voice ID, controls, pronunciation substitutions, and seed where supported. [Pronunciation input](https://github.com/Zyphra/ZONOS3-Mini/blob/main/docs/guide.md#pronunciation-input-phoneme-tokens)

### Reuse the downloaded WebGPU weights

The local playground downloads the compatible backbone weights and ZAC audio codec on first use and caches them in the browser. Retain the site data and return to the same URL, browser profile and browser partition for retakes. If Studio starts downloading the model unexpectedly, check that the same profile is in use and inspect Cache Storage for the playground origin using the browser’s application tools. Restore missing or incompatible assets from the official release and reuse them on later runs. The playground can still need network access for its page and manifests while reusing cached model files. [WebGPU setup](https://github.com/Zyphra/ZONOS3-Mini/blob/main/servers/web/README.md#build-and-run)

If a project already has a narration master, keep the original voice and settings for matching retakes when available. Use speaker-approved reference audio for a requested personal voice and keep that audio, its transcript and any embeddings out of shared assets.

## Narration timing and review

Use stable utterance IDs and keep the canonical script distinct from TTS spellings. Cache reusable takes by the spoken text, pronunciation, model and voice, generation settings and seed where supported. Keep personal-voice approval and reference provenance in private production records when applicable. Listen to a representative excerpt when possible and screen for omissions and mispronunciations with local ASR and alignment. Retain unchanged takes, regenerate the affected paragraphs and listen across joins. Assemble the continuous WAV with measured speech and deliberate holds. Align the canonical caption text locally to that finished WAV, which supplies the speech timing for Manim and the Remotion event manifest. Record actual measurements and review methods, and describe the narration as locally synthesized in delivery notes.

## Manifest and editorial mapping

A practical manifest stores:

- Schema version, timing mode, delivery width/height, fps and total frames.
- Stable scene IDs and source/final half-open frame ranges `[start, end)`.
- Utterance IDs, canonical text, measured times and relevant source-media offsets.
- Subtitle cues with canonical text and precise times, plus frame bounds for display.
- Chapter starts; assessment IDs, question/hold/reveal frames and remediation targets.
- Summary/end-screen and laboratory-invitation events.
- Scientific values and plotted samples exported from the canonical model.

Frames are the editing clock. Retain measured sub-frame speech/caption precision where appropriate; document quantization and display rounding. Rounded YouTube chapter labels need not equal a precise frame seek, but must not become a separate manually maintained clock.

In preserve mode, freeze the original scene starts, duration and assessment/review schedule. Verify contiguous coverage, no missing narration, captions in bounds, intended non-overlap and question-before-answer ordering. Do not expose a correct option during a prediction hold through an unrelated overlay. Reuse ASR/alignment for spoken-word highlights, allowing reviewed scientific aliases without changing caption spelling.

A replacement voice can change speech duration. Keep the original frame schedule if the measured takes fit with the intended teaching pauses intact. When they cannot fit, revise the spoken phrasing or use the recut workflow for timing changes within scope. Align every changed take to the finished WAV before updating downstream cues.

A recut needs an explicit mapping that accounts for trims, inserts, holds and speed changes. Map source utterance/visual events into final frames, generate a new baseline deliberately, and regenerate every dependent export. Otherwise refuse unexplained duration/scene drift. A verifier that compares a schedule with a duplicate of itself adds little evidence: probe the actual file and inspect important decoded boundaries too.

Provide a synchronization command that reads canonical inputs, validates the finished render and regenerates quiz JSON/CSV/Markdown, native H5P parameters, chapter/review targets, captions, description and active website configuration. Report old→new values, frame/duration deltas, cue coverage and unverified areas. A prepared timeline must have a different status from a render-validated result.

## Editable visual production

Preserve model-derived Manim waveforms, axes, field patterns and geometry. Use a professional original identity, readable scientific type, consistent notation and color-independent labels. Add pacing and visual emphasis only when they help a learner reason: a boundary-condition reveal, a parameter comparison, a unit check, or a limitation callout. Do not add generative pseudo-physics or decorative motion that obscures the explanation.

Show prediction options without a leading highlight, retain a deliberate reasoning pause, and reveal the explanation afterward. Match question IDs to notebook tasks. Finish with a clear route to independent calculation and transfer. Inspect equation scaling, symbols, units, axis labels, text margins, transitions and optional caption overlays at realistic phone viewing sizes.

Keep the baseline composition or comparison render accessible. Preview approved narration while editing, but mute embedded Manim audio if the continuous narration is supplied separately. Default to uploadable SRT/VTT with selective visual emphasis; offer burned captions only when requested or tested for readability.

## Sample, full render and caching

Expose repeatable commands for media preparation, manifest synchronization, Studio preview, a short baseline/polished comparison, stills, full rendering and verification. Typical command names are `prepare:media`, `preview`, `render:sample`, `render:baseline`, `stills`, `render:full` and `verify`; implement the commands before documenting them as working.

Use a small sample containing narration and a representative difficult visual before a long render. Resolve executable, media, color and audio issues there. Configure executable paths and concurrency; a browser binary that works on one Windows machine is not a portable default. Use a supported installed headless browser, record it, and verify it starts. Do not repeatedly retry the same failing executable without new evidence.

Render chapters/scenes incrementally when useful. Cache by all relevant inputs: source code, CSS, fonts, model/event data, media hashes, lockfile, render settings and launcher configuration. Use temporary files for incomplete chunks and accept a cache entry only after successful completion/validation. Keep preview/still/full bundle directories isolated so a concurrent proof render cannot overwrite an active production bundle. Handle interruption without silently accepting partial video.

For timing-preserving edits, rendering video-only chunks and muxing the approved continuous WAV once avoids audio seams and duplicate narration. Preserve the intended channel layout and measure the result: duplicating mono into stereo can change measured loudness. Samples and full delivery should use the same tested audio path. Do not normalize or resample merely to imply higher quality.

## Delivery verification

Probe with FFprobe/PyAV or equivalent and decode the entire finished file with FFmpeg or equivalent. Verify:

- Actual frame count, duration, fps, dimensions, codecs, pixel format and color metadata. A requested `yuv420p` setting alone does not prove limited-range BT.709 output.
- The intended audio track count/layout, continuity, clipping, loudness and true peak. About −16 to −18 LUFS with headroom around −1.5 dBTP is a starting target, not a substitute for measurement.
- Audio alignment against the approved master at several speech-containing points across the lecture. Correlation is useful for unchanged narration; for a recut use the explicit segment mapping and appropriate tolerance. Silence is not a useful correlation anchor.
- Actual embedded chapter names/times and extracted caption text/times where included. SRT/VTT must cover canonical speech, preserve scientific terms and remain within bounds.
- Decoded frames around equation reveals, question holds, scene transitions and the closing lab invitation. Inspect real delivery frames as well as separately rendered stills.

Deliver the MP4, WAV or retained master reference, SRT/VTT, an original scientifically accurate thumbnail, chapters, description and manually enterable YouTube quiz entries. Record hashes, versions, actual measurements and paths. Distinguish signal/ASR checks from a human perceptual judgment of voice naturalness.
