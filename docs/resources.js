// Links without a scheme refer to files on the repository's main branch.
const bandFoldingLecture = 'https://ph7klw76.github.io/SIF3008/docs/electronic-structure/band-folding-interactive/';
// Keep IDs stable so that saved items and shared links continue to work.
const resources = [
  {
    id: 'physics-discovery-game', category: 'Active learning', icon: 'game', format: 'Codex skill + master prompt',
    title: 'Build a physics discovery game',
    summary: 'Turn any physics topic into a mystery. Students choose an experiment, challenge a rival model and defend a prediction.',
    keywords: 'creative learning, critical thinking, inquiry, game-based learning, simulation, undergraduate, uncertainty, The Unknown Universe, the late signal, cooling curves, the colour cue, SKILL.md',
    heading: 'Try it in class',
    steps: [
      'Give pairs the 100 m cable reading in The late signal. Before they spend a test, ask which cable length could expose a wrong assumption.',
      'Have one student defend each explanation. Ask them to swap roles if the reading contradicts their model. Which observation changed their minds?',
      'Collect a forecast for the unseen cable and a range of plausible readings. Ask whether a third explanation could still fit.',
    ],
    links: [['Teaching notes', 'docs/physics-discovery-game/guide.md'], ['Play The Unknown Universe', 'https://ph7klw76.github.io/physcis_game/']]
  },
  {
    id: 'interactive-video', category: 'Active learning', icon: 'play', format: 'Tutorial',
    title: 'Interactive YouTube lessons',
    summary: 'Pause a “free energy” video and ask students to find the missing energy input.',
    steps: [
      'Pick a short clip with a testable claim. Stop just before the demonstration reveals its result.',
      'In UMspectrum, choose Interactive Content, add an interactive video and set a question to pause playback. Ask which energy transfers the camera leaves out.',
      'Replay the clip. Have pairs sketch a system boundary and propose a measurement that could settle the claim.'
    ],
    links: [['View illustrated tutorial', 'creative_interactive_youtube.md']]
  },
  {
    id: 'quantum-dots', category: 'Active learning', icon: 'atom', format: 'Case study',
    title: 'The quantum dot mystery',
    summary: 'Give teams one week to explain why a solar concentrator falls short of its design.',
    steps: [
      'Hand out the HelioDots case after introducing quantum confinement. The dots should emit near 700 nm, but the spectrum is broad and the yield is low.',
      'Ask each team to compare two possible causes, such as a spread of dot sizes and surface defects. Which observation would distinguish them?',
      'Collect a short consulting report with a diagnosis, supporting evidence and a proposed test. Assess how well the evidence rules out alternatives.'
    ],
    links: [['Read the teaching guide', 'PBL.md'], ['Case handout (PDF)', 'The Quantum Dot Solar Concentrator Mystery (1).pdf']]
  },
  {
    id: 'exit-quiz', category: 'Assessment', icon: 'check', format: 'Prompt',
    title: 'A five-question exit quiz',
    summary: 'Turn lecture slides into a short ChatGPT quiz that reveals where reasoning breaks down.',
    steps: [
      'Choose slides that cover one learning outcome. Use only material you have permission to share.',
      'Test the questions and answer key yourself. Ask students to commit to an answer before they see feedback.',
      'Collect one explanation from each pair. Open the next class with a variation on the question that caused the most disagreement.'
    ],
    prompt: 'Using the attached slides, ask five multiple-choice questions in order of increasing difficulty. Give me one question at a time and wait for my answer and reasoning. Explain why the answer is correct, cite the relevant slide and address one plausible misconception before continuing.',
    links: [['See the ChatGPT example', 'classend.md'], ['Sample questions (PDF)', 'MCQsontheclass.pdf']]
  },
  {
    id: 'magnetism', category: 'Simulations', icon: 'wave', format: 'Python',
    title: 'Magnetism with Python',
    summary: 'Explore spin coupling, magnon dispersion and domain walls with a PyQt5 simulation.',
    steps: [
      'Set up the desktop demo using the installation steps in the guide. Open the two-spin view before showing the controls.',
      'Have students sketch the alignment they expect for a chosen exchange coupling. Change one parameter and compare the display with their sketches.',
      'Move to a chain or domain wall. Ask what changes when each spin has more neighbours.'
    ],
    links: [['Read setup instructions', 'Interactive_Physics_Teaching.md'], ['Python source', 'mag (2).py']]
  },
  {
    id: 'band-folding', category: 'Simulations', icon: 'layers', format: 'Browser lab',
    title: 'Band folding and the density of states',
    summary: 'Trace a band across a Brillouin zone boundary in an interactive SIF3008 lecture.',
    steps: [
      'Sketch a dispersion curve and mark the first Brillouin zone. Ask where a state outside the zone will appear after folding.',
      'Use the interactive lecture to compare the folded bands with the original sketch. Identify where a gap opens.',
      'Have students predict how that gap will appear in the density of states. Check the prediction in the browser lab.'
    ],
    links: [['Launch the lecture', bandFoldingLecture]]
  },
  {
    id: 'name-picker', category: 'Active learning', icon: 'people', format: 'Classroom tool',
    title: 'Random name picker',
    summary: 'Invite a different student or group to share each time, without repeats in a round.',
    steps: ['Give everyone time to think and discuss before drawing a name. Allow students to pass or ask a partner to help.'],
    links: [['Standalone HTML example', 'pickname.md']]
  },
  {
    id: 'learning-outcomes', category: 'Assessment', icon: 'target', format: 'Prompt',
    title: 'Diagnose one learning outcome',
    summary: 'Use adaptive questions to distinguish a conceptual gap from a calculation error.',
    steps: [
      'Choose one observable outcome from the syllabus and one common misconception.',
      'Reserve the last 10–15 minutes for a short diagnostic. Check the answer choices for ambiguity before class.',
      'Group responses by the reasoning behind them. Prepare a follow-up example for each recurring difficulty.'
    ],
    prompt: 'Quiz me on [learning outcome] using my course notes. Ask one multiple-choice question at a time. Wait for my reasoning, explain the answer and ask whether I need clarification. If I struggle, simplify the same idea. If I succeed, ask me to apply it in a new context. After five questions, identify one concept to review.',
    links: [['Read the full prompt', 'DiagnosticAssessor.md'], ['Example quiz (PDF)', 'Condensed Matter Physics Diagnostic Assessor - First learning outcome quiz.pdf']]
  },
  {
    id: 'claude', category: 'Assessment', icon: 'check', format: 'Tutorial',
    title: 'Course quizzes with Claude',
    summary: 'Build a sequence of smart materials questions grounded in a folder of lecture notes.',
    steps: [
      'Prepare a dedicated folder containing only approved teaching materials. Select that folder in Claude Cowork.',
      'Use the guide’s instructions to generate one question at a time. Check the correct answer against the source notes.',
      'Change the final question to a real design decision. Ask students which material they would choose and why.'
    ],
    links: [['View the Claude workflow', 'diagnostictestClaude.md']]
  },
  {
    id: 'feedback', category: 'Assessment', icon: 'pen', format: 'Prompt',
    title: 'Feedback on final-year reports',
    summary: 'Use a marking rubric to spot unsupported claims, unclear units and false precision.',
    steps: [
      'Choose an anonymised extract you can share, together with the relevant rubric criteria.',
      'Ask for comments tied to passages. Check references, units and uncertainties against the actual data.',
      'Have the author justify one revision and one suggestion they decided to reject. Leave grading to the instructor.'
    ],
    prompt: 'Review this extract against the supplied rubric. For each concern, quote the relevant phrase and identify its rubric criterion. Check scientific reasoning, units, significant figures and uncertainty. Ask a revision question for each issue. Flag anything you cannot verify.',
    links: [['See a worked review', 'FYP.md']]
  },
  {
    id: 'problem-solving', category: 'AI tools', icon: 'chat', format: 'Prompt',
    title: 'A tutor for problem solving',
    summary: 'Ask for a hint, test a limiting case and explain a quantum mechanics solution aloud.',
    steps: [
      'Have students attempt the problem and record the step where they got stuck.',
      'Use the prompt for a single hint. Ask students to complete the calculation and check the result independently.',
      'Change one assumption and ask which step of the solution must change.'
    ],
    prompt: 'Ask me what I have tried and where I am stuck. Guide me with one open question at a time. Wait for my attempt before giving a hint. Once I have a result, ask for a units check, a limiting case and a physical interpretation.',
    links: [['Read the Meta-Expert guide', 'metaexpert.md'], ['Reflection example (PDF)', 'reflection_question.pdf']]
  },
  {
    id: 'lab-data', category: 'AI tools', icon: 'wave', format: 'Lab activity',
    title: 'Analysing laboratory data',
    summary: 'Fit a damped pendulum model and test whether a convincing plot stands up to scrutiny.',
    steps: [
      'Plot the raw data first. Label units and estimate a period and decay time by eye.',
      'Compare the fitted parameters with the estimates. Inspect residuals for structure and check how uncertainties were obtained.',
      'Read the second example in the guide. Ask which missing assumptions might explain the failed attempt to reproduce a published contour plot.'
    ],
    prompt: 'Fit the attached damped pendulum measurements using nonlinear regression. State the model, parameter units, starting values and assumptions. Show the code, a plot with the observations and fit, the residuals and parameter uncertainties. Explain how to check the result.',
    links: [['Explore both analyses', 'lab.md']]
  },
  {
    id: 'teaching-media', category: 'AI tools', icon: 'play', format: 'Examples',
    title: 'Audio and video from slides',
    summary: 'Compare a narrated slide overview with a scripted physics video for revision.',
    steps: [
      'Pick a short slide sequence with a single takeaway. Describe any diagram that a listener would otherwise miss.',
      'Compare an overview made from the slides in NotebookLM with a scripted version in InVideo.',
      'Check the narration against the equations, correct captions and end with a prediction question.'
    ],
    links: [['Browse media examples', 'AI_teaching.md'], ['Quantum Physics and Life', 'https://youtu.be/BvSnVsv3DIA']]
  },
  {
    id: 'notebooklm', category: 'AI tools', icon: 'book', format: 'PDF',
    title: 'Getting started with NotebookLM',
    summary: 'Explore how to turn a set of course sources into a focused study session.',
    steps: [
      'Read the illustrated introduction, then choose one lecture and a short supporting text.',
      'Ask a question that requires both sources. Compare each part of the answer with the cited passage.',
      'Invite students to write a question the supplied sources cannot answer.'
    ],
    links: [['Open the guide (PDF)', 'NotebookLM_Understand_Anything.pdf'], ['NotebookLM', 'https://notebooklm.google.com/']]
  },
  {
    id: 'university-physics-course', category: 'Course design', icon: 'book', format: 'Skill + AI prompt',
    title: 'Build a university physics course',
    summary: 'Turn a syllabus into a course plan, interactive lectures and Python labs with a reusable Codex skill.',
    heading: 'How to start',
    steps: [
      'Extract the ZIP and put the entire university-physics-course folder in .agents/skills/ inside your Codex project.',
      'Add your syllabus and approved teaching materials. Choose the starter prompt or customise the course brief below, then paste it into Codex.',
      'Review the weekly plan. Test one prediction, its feedback and the matching lab before expanding to the full course.'
    ],
    prompt: 'Use $university-physics-course to build or upgrade my university physics course using validated Python and Manim, local narration, a synchronized Remotion video workflow, integrated H5P and an executable JupyterLite lab; publish and verify the course when I request it.',
    links: [['Full SKILL.md', '.agents/skills/university-physics-course/SKILL.md']]
  },
  {
    id: 'sif3008-band-folding', category: 'Course design', icon: 'layers', format: 'Worked example',
    title: 'SIF3008: Interactive band folding',
    summary: 'Does doubling the unit cell open a gap? Follow one prediction from an H5P video to a model explorer and a Python lab.',
    heading: 'Lecturer’s walkthrough',
    featuredLink: ['Open the SIF3008 lecture', bandFoldingLecture],
    steps: [
      'Ask students to sketch the bands before the reveal. Use the video feedback to revisit an incorrect prediction.',
      'Set Chain bond contrast to 0, then 0.30. The folded branches touch for equal bonds. Alternating the hopping strengths opens a gap of 1.20t, where t is the reference hopping energy.',
      'Ask students to predict the gap at 0.15 and check it with the real-space calculation in JupyterLite. A gap of 0.60t is the expected result.'
    ],
    stepLinks: [['Watch & Question', bandFoldingLecture + '#watch'], ['Model explorer', bandFoldingLecture + '#explore'], ['Python lab', bandFoldingLecture + '#python-lab']],
    promptHeading: 'Adapt with the University Physics Course skill',
    prompt: 'Use $university-physics-course to turn my notes on [topic] into an interactive lecture for [student level]. Follow the SIF3008 band-folding example. Choose a common misconception and ask for a prediction before the video reveals the result. Add an H5P question with feedback and a review link. Build a model explorer and a JupyterLite notebook that test the same prediction. Include an independent check, a new case for students to explain and an answer key for the lecturer. Keep the preview local for review.',
    links: [['Instructor notes', 'https://github.com/ph7klw76/creative_teaching_methods/blob/main/docs/interactive-physics-course.md#sif3008-worked-example']]
  },
  {
    id: 'quantum-mechanics', category: 'Course design', icon: 'layers', format: 'Essay',
    title: 'Teaching difficult physics',
    summary: 'Break an advanced quantum mechanics problem into steps students can practise.',
    steps: [
      'Try a baseline problem without hints. Find the first point at which students stop making progress.',
      'Separate the physics decision from the mathematical work. For instance, ask for the relevant boundary conditions before requesting a solution.',
      'Remove the support gradually and test an unfamiliar version of the same problem.'
    ],
    links: [['Read the essay', 'teachingdifficultsubject.md']]
  },
  {
    id: 'lecture-notes', category: 'Course design', icon: 'pen', format: 'Tutorial',
    title: 'From lecture notes to slides',
    summary: 'Follow a smart materials course from an initial reading list to a narrated slide deck.',
    steps: [
      'Start with the syllabus and identify a gap in available reading material. The example uses piezoelectric polymers.',
      'Check the draft notes against course sources. Work through the derivations before creating slides in NotebookLM.',
      'Review each slide for one clear idea. Record the narration and add a question where students should pause.'
    ],
    links: [['Follow the workflow', 'AI_LectureNotes.md'], ['Watch the overview', 'https://youtu.be/treEjoKbDXw']]
  },
  {
    id: 'ai-in-physics', category: 'Course design', icon: 'book', format: 'Review',
    title: 'AI in undergraduate physics',
    summary: 'Compare approaches to tutoring, feedback and assessment across a physics course.',
    steps: [
      'Choose one task where students need more feedback. Decide which reasoning they must still demonstrate independently.',
      'Read the corresponding section on lectures, tutorials, homework or labs and draft a small trial.',
      'Use an unaided transfer question to check what students can do afterwards.'
    ],
    links: [['Read the review', 'physics_teaching.md'], ['Assignment redesign (PDF)', 'Redesigning Magnetism Assignment.pdf']]
  },
  {
    id: 'workshop', category: 'AI tools', icon: 'play', format: 'Workshop',
    title: 'Teach Smarter with AI',
    summary: 'Watch a recorded workshop and adapt one demonstration for your next class.',
    steps: [
      'Choose a teaching task you would like to improve before watching the recording.',
      'Pause at a relevant demonstration. Recreate it with a short example from your course.',
      'Compare the result with what you would give students and list the corrections you needed to make.'
    ],
    links: [['Watch on YouTube', 'https://www.youtube.com/watch?v=kxP_y0DHO6o']]
  },
  {
    id: 'academy', category: 'Course design', icon: 'people', format: 'Community',
    title: 'OpenAI Academy',
    summary: 'Explore professional learning resources and bring an example to a teaching discussion.',
    steps: [
      'Find a session or resource relevant to higher education.',
      'Pick an idea and sketch a classroom trial with a colleague. Decide how you will check the effect on student reasoning.'
    ],
    links: [['Visit the Academy', 'https://academy.openai.com/']]
  }
];
