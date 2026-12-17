<a href="https://ph7klw76.github.io/creative_teaching_methods/"><img align="right" width="30%" src="docs/physics.webp" alt="An open book with an atom, a wave and a cube above it"></a>

# Creative Teaching Methods

Practical activities for university physics educators. Ask students to test a claim, predict what a simulation will show or explain where a solution went wrong.

**[Explore the resource library ↗](https://ph7klw76.github.io/creative_teaching_methods/)** · [Open the name picker](https://ph7klw76.github.io/creative_teaching_methods/#name-picker) · [Try the browser lab](https://ph7klw76.github.io/creative_teaching_methods/#band-folding)

<br clear="all">

## Plan your next class

- **Build a discovery game.** [Enter a physics topic](https://ph7klw76.github.io/creative_teaching_methods/#physics-discovery-game), give the class two rival explanations and ask which measurement could change their minds.
- **Start a discussion.** Pause a [video demonstration](creative_interactive_youtube.md) and ask pairs to account for every energy input.
- **Run a one-week investigation.** Give teams the [quantum dot handout](The%20Quantum%20Dot%20Solar%20Concentrator%20Mystery%20%281%29.pdf) and ask them to propose a measurement that distinguishes two explanations.
- **Check understanding before students leave.** Adapt the [five-question exit quiz](https://ph7klw76.github.io/creative_teaching_methods/#exit-quiz) to one learning outcome.

## Resource directory

[Active learning](#active-learning) · [Simulations](#simulations) · [Assessment](#assessment) · [AI tools](#ai-tools) · [Course design](#course-design)

Select a resource title for the original material or the last column for a short teaching plan. The [website](https://ph7klw76.github.io/creative_teaching_methods/#library) lets you search by topic and save activities in your browser.

### Active learning

| Resource | Classroom use | On the site |
| --- | --- | --- |
| [Build a physics discovery game](docs/physics-discovery-game/guide.md) | Use a Codex skill and master prompt to turn a topic into an experiment with competing models and a blind forecast. | [Game builder ↗](https://ph7klw76.github.io/creative_teaching_methods/#physics-discovery-game) |
| [Interactive YouTube lessons](creative_interactive_youtube.md) | Pause a “free energy” video and ask students to find the missing energy input. | [Tutorial ↗](https://ph7klw76.github.io/creative_teaching_methods/#interactive-video) |
| [The quantum dot mystery](PBL.md) | Give teams one week to explain why a solar concentrator falls short of its design. | [Case study ↗](https://ph7klw76.github.io/creative_teaching_methods/#quantum-dots) |
| [Random name picker](pickname.md) | Invite a different student or group to share each time, without repeats in a round. | [Classroom tool ↗](https://ph7klw76.github.io/creative_teaching_methods/#name-picker) |

#### Physics discovery game · Skill and master prompt

**[Download the complete skill (ZIP)](https://ph7klw76.github.io/creative_teaching_methods/physics-discovery-game.zip)** · [Read SKILL.md](.agents/skills/physics-discovery-game/SKILL.md) · [Copy the master prompt](docs/physics-discovery-game/master-prompt.txt) · [Customise the prompt](https://ph7klw76.github.io/creative_teaching_methods/#physics-discovery-game)

**[Play The Unknown Universe ↗](https://ph7klw76.github.io/physcis_game/)** to see what you can create with this skill and master prompt. As the flight scientist on a rescue mission, you test rival laws across ten universes. Start with Universe 01 and decide what to measure before the ship approaches a beacon.

To use the same format, open the [prompt builder](https://ph7klw76.github.io/creative_teaching_methods/#physics-discovery-game), select **Use the example’s format** and enter your topic. This selects ten missions with cinematic briefings. You can also start with one investigation.

Extract the folder into `.agents/skills/` in your project. Open the project in Codex and try this request, or use the full master prompt above with a different topic.

```text
Use $physics-discovery-game to build a first-year investigation of cooling curves.
Give pairs two readings that fit two models and a limited choice of measurement times.
Ask what would rule out their favourite explanation. Change the room temperature
for the final forecast. Include a separate instructor key and a tested local preview.
```

Try [The late signal](https://ph7klw76.github.io/creative_teaching_methods/physics-discovery-game/play.html) for a three-minute introduction or [The colour cue](https://ph7klw76.github.io/creative_teaching_methods/physics-discovery-game/cooling.html) for the cooling investigation. The [teaching notes](docs/physics-discovery-game/guide.md) include answers and a rubric.

### Simulations

| Resource | Classroom use | On the site |
| --- | --- | --- |
| [Magnetism with Python](Interactive_Physics_Teaching.md) | Explore spin coupling, magnon dispersion and domain walls with a PyQt5 simulation. | [Python ↗](https://ph7klw76.github.io/creative_teaching_methods/#magnetism) |
| [Band folding and the density of states](https://ph7klw76.github.io/SIF3008/docs/electronic-structure/band-folding-interactive/) | Trace a band across a Brillouin zone boundary in an interactive SIF3008 lecture. | [Browser lab ↗](https://ph7klw76.github.io/creative_teaching_methods/#band-folding) |

### Assessment

| Resource | Classroom use | On the site |
| --- | --- | --- |
| [A five-question exit quiz](classend.md) | Turn lecture slides into a short ChatGPT quiz that reveals where reasoning breaks down. | [Prompt ↗](https://ph7klw76.github.io/creative_teaching_methods/#exit-quiz) |
| [Diagnose one learning outcome](DiagnosticAssessor.md) | Use adaptive questions to distinguish a conceptual gap from a calculation error. | [Prompt ↗](https://ph7klw76.github.io/creative_teaching_methods/#learning-outcomes) |
| [Course quizzes with Claude](diagnostictestClaude.md) | Build a sequence of smart materials questions grounded in a folder of lecture notes. | [Tutorial ↗](https://ph7klw76.github.io/creative_teaching_methods/#claude) |
| [Feedback on final-year reports](FYP.md) | Use a marking rubric to spot unsupported claims, unclear units and false precision. | [Prompt ↗](https://ph7klw76.github.io/creative_teaching_methods/#feedback) |

### AI tools

| Resource | Classroom use | On the site |
| --- | --- | --- |
| [A tutor for problem solving](metaexpert.md) | Ask for a hint, test a limiting case and explain a quantum mechanics solution aloud. | [Prompt ↗](https://ph7klw76.github.io/creative_teaching_methods/#problem-solving) |
| [Analysing laboratory data](lab.md) | Fit a damped pendulum model and test whether a convincing plot stands up to scrutiny. | [Lab activity ↗](https://ph7klw76.github.io/creative_teaching_methods/#lab-data) |
| [Audio and video from slides](AI_teaching.md) | Compare a narrated slide overview with a scripted physics video for revision. | [Examples ↗](https://ph7klw76.github.io/creative_teaching_methods/#teaching-media) |
| [Getting started with NotebookLM](NotebookLM_Understand_Anything.pdf) | Explore how to turn a set of course sources into a focused study session. | [PDF ↗](https://ph7klw76.github.io/creative_teaching_methods/#notebooklm) |
| [Teach Smarter with AI](https://www.youtube.com/watch?v=kxP_y0DHO6o) | Watch a recorded workshop and adapt one demonstration for your next class. | [Workshop ↗](https://ph7klw76.github.io/creative_teaching_methods/#workshop) |

### Course design

**[Build a university physics course with Codex](docs/interactive-physics-course.md)** · [Customise the AI prompt](https://ph7klw76.github.io/creative_teaching_methods/#university-physics-course) · [Download the skill (ZIP)](https://ph7klw76.github.io/creative_teaching_methods/university-physics-course.zip)

Start with your syllabus and one prediction students should be able to defend. The [full skill instructions](.agents/skills/university-physics-course/SKILL.md) connect the course plan to a tested Python model, narrated lessons, H5P questions and a JupyterLite lab.

#### Worked example · SIF3008 interactive band-folding lecture

**[Open the lecture](https://ph7klw76.github.io/SIF3008/docs/electronic-structure/band-folding-interactive/)** · [Lecturer’s walkthrough and AI prompt](https://ph7klw76.github.io/creative_teaching_methods/#sif3008-band-folding)

Does grouping identical atoms into pairs open an energy gap? See how the University Physics Course skill connects a [timed prediction](https://ph7klw76.github.io/SIF3008/docs/electronic-structure/band-folding-interactive/#watch), a [model students can change](https://ph7klw76.github.io/SIF3008/docs/electronic-structure/band-folding-interactive/#explore) and a [Python investigation](https://ph7klw76.github.io/SIF3008/docs/electronic-structure/band-folding-interactive/#python-lab). Use the [instructor notes](docs/interactive-physics-course.md#sif3008-worked-example) to adapt the same sequence to your topic.

<details>
<summary>Copy the original university physics course prompt</summary>

```text
Use $university-physics-course to build or upgrade my university physics course using validated Python and Manim, local narration, a synchronized Remotion video workflow, integrated H5P and an executable JupyterLite lab; publish and verify the course when I request it.
```

Add your topic, student level, prerequisites, duration, source files and learning outcomes. The [course guide](docs/interactive-physics-course.md) includes a worked example and a checklist for reviewing the result.

</details>

| Resource | Classroom use | On the site |
| --- | --- | --- |
| [Teaching difficult physics](teachingdifficultsubject.md) | Break an advanced quantum mechanics problem into steps students can practise. | [Essay ↗](https://ph7klw76.github.io/creative_teaching_methods/#quantum-mechanics) |
| [From lecture notes to slides](AI_LectureNotes.md) | Follow a smart materials course from an initial reading list to a narrated slide deck. | [Tutorial ↗](https://ph7klw76.github.io/creative_teaching_methods/#lecture-notes) |
| [AI in undergraduate physics](physics_teaching.md) | Compare approaches to tutoring, feedback and assessment across a physics course. | [Review ↗](https://ph7klw76.github.io/creative_teaching_methods/#ai-in-physics) |
| [OpenAI Academy](https://academy.openai.com/) | Explore professional learning resources and bring an example to a teaching discussion. | [Community ↗](https://ph7klw76.github.io/creative_teaching_methods/#academy) |

## Using the materials

Check AI-generated answers, calculations and references against your course sources. Use approved tools and remove identifying details from student work. Give students an opportunity to explain how they checked their results.

For more examples, see the [prompt collection](teaching-prompts.txt), [reflection questions](reflection_question.pdf) and [magnetism assignment redesign](Redesigning%20Magnetism%20Assignment.pdf).

## Contributing

[Suggest a change](https://github.com/ph7klw76/creative_teaching_methods/issues/new) or open a pull request. Include a learning outcome, what students will do and how you will check their understanding. Use fictional examples for class lists.

The site is plain HTML, CSS and JavaScript in [docs](docs/). Open [index.html](docs/index.html) locally to preview it. To add an activity, edit [resources.js](docs/resources.js) and the directory above. Keep existing resource IDs so shared links and bookmarks still work.

The discovery game skill and its master prompt live in [the skill folder](.agents/skills/physics-discovery-game/). After editing them, run `python tools/package_game.py` to refresh the public files and the offline prompt builder. Run `python tools/package_game.py --check` to detect mismatches. See the [browser test](tools/check_game.cjs) for the local and published checks.
