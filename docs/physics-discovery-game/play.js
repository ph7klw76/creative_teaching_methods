'use strict';

// The meter is a scripted simulation. A reference defines both specifications.
// Only the spare readings have bounded errors. There is no random re-roll.
const scenarios = [
  { fault: 'A', errors: [3, -3, 2, -4] },
  { fault: 'B', errors: [-2, 2, -3, 4] },
  { fault: 'B', errors: [4, 4, -1, -2] },
  { fault: 'A', errors: [-3, -1, 4, 2] },
];
const lengths = [25, 95, 105, 175];
const get = (id) => document.getElementById(id);
const requested = Number(new URLSearchParams(location.search).get('case'));
const number = Number.isInteger(requested) && requested >= 1 && requested <= scenarios.length ? requested : 1;
const scenario = scenarios[number - 1];
const log = {
  activity: 'The late signal',
  version: 1,
  case: number,
  simulated: true,
  units: { distance: 'm', time: 'ns' },
  reference: { length: 100, delay: 600 },
  errorBound: 5,
  tests: [],
  submission: null,
  practice: null,
};
const test = get('test');
const form = get('transfer');
const input = (key) => form.elements.namedItem(key);
const submitField = (group, name) => group.elements.namedItem(name).valueAsNumber;
const forecast = (length) => ({ A: 5 * length + 100, B: 6 * length });
const consistent = (model) =>
  log.tests.every((t) => Math.abs(t.measured - t.models[model]) <= log.errorBound);
const supported = () => ['A', 'B'].filter(consistent).join('');
let step = 'test';

get('scenario').textContent = 'Case 0' + number;
get('next').href = 'play.html?case=' + ((number % scenarios.length) + 1);

function screen(id, phase, title) {
  step = id;
  for (const key of ['test', 'result', 'transfer', 'debrief']) get(key).hidden = key !== id;
  const recap = get('recap');
  recap.hidden = !log.tests.length || !['transfer', 'test'].includes(id);
  recap.textContent =
    'Your readings (±5 ns) · ' + log.tests.map((t) => t.length + ' m gave ' + t.measured + ' ns').join(' · ');
  get('phase').textContent = phase;
  get('step').textContent = title;
  get('step').focus({ preventScroll: true });
  document.querySelector('.task').scrollIntoView({ block: 'start' });
  get('saved').textContent = '';
}

// The trace marks arrival time only. Its height and shape carry no observations.
function scope(ns) {
  const x = (t) => 31 + (368 * t) / 1200;
  const ticks = [0, 300, 600, 900, 1200]
    .map(
      (t) =>
        '<path d="M' +
        x(t) +
        ' 15V102" stroke="#2c4a61"/><text x="' +
        x(t) +
        '" y="124" fill="#bfdaef" text-anchor="middle" font-size="16">' +
        t +
        '</text>',
    )
    .join('');
  get('scope').innerHTML =
    ticks +
    '<path d="M31 28H399M31 63H399M31 98H399" stroke="#25405a"/>' +
    '<path d="M215 10V104" stroke="#ffce82" stroke-width="2" stroke-dasharray="4 4"/>' +
    '<path d="M31 78H' +
    (x(ns) - 7) +
    'l4 -9 3 -42 3 64 4 -13H399" stroke="#82f4d6" fill="none" stroke-width="3"/>' +
    '<circle cx="' +
    x(ns) +
    '" cy="27" r="5" fill="#82f4d6"/>';
}
scope(600);
function record(t) {
  const row = get('rows').insertRow();
  const header = document.createElement('th');
  header.scope = 'row';
  header.textContent = t.length + ' m';
  row.append(header);
  for (const value of [t.models.A, t.models.B, t.measured]) row.insertCell().textContent = value;
  get('budget').textContent = log.tests.length === 1 ? '1 test left' : '0 tests left';
  get('evidence').textContent = t.length + ' m spare · measured delay';
  get('reading').innerHTML = t.measured + ' <span>ns</span>';
  scope(t.measured);
}

test.onsubmit = (e) => {
  e.preventDefault();
  if (step !== 'test' || log.tests.length >= 2 || !test.reportValidity()) return;
  const length = Number(test.elements.namedItem('length').value);
  if (!lengths.includes(length) || log.tests.some((t) => t.length === length)) return;
  const predictions = { A: submitField(test, 'a'), B: submitField(test, 'b') };
  const plan = test.elements.namedItem('plan').value.trim();
  const models = forecast(length);
  const measured = models[scenario.fault] + scenario.errors[lengths.indexOf(length)];
  const t = { length, predictions, plan, models, measured };
  log.tests.push(t);
  record(t);
  const exact = predictions.A === models.A && predictions.B === models.B;
  get('test-report').textContent =
    'You predicted A at ' +
    predictions.A +
    ' ns and B at ' +
    predictions.B +
    ' ns. ' +
    (exact ? 'Both calculations check out.' : 'Recheck the fixed wait and the percentage change.');
  get('comparison').textContent =
    'The specified models predict ' +
    models.A +
    ' ns for A and ' +
    models.B +
    ' ns for B. The meter can be off by up to 5 ns. Which predictions fit the reading?';
  const overlap = Math.abs(models.A - models.B) <= 2 * log.errorBound;
  get('advice').textContent =
    (overlap ? 'The two possible ranges overlap here. ' : 'The possible ranges do not overlap here. ') +
    (log.tests.length === 1
      ? 'Use your last test if it could change your decision. Otherwise go straight to the prediction.'
      : 'Use both readings to decide. It is fine to report that both explanations still fit.');
  get('another').hidden = log.tests.length === 2;
  get('proceed').classList.toggle('only', log.tests.length === 2);
  screen('result', '02  /  Compare evidence', length + ' m gave ' + measured + ' ns');
};

get('another').onclick = () => {
  if (step !== 'result' || log.tests.length !== 1) return;
  test.reset();
  for (const radio of test.querySelectorAll('[type=radio]')) {
    radio.disabled = log.tests.some((t) => t.length === Number(radio.value));
  }
  screen('test', '01  /  One test left', 'Which length adds evidence?');
};

function updateChoice() {
  const both = input('claim').value === 'AB';
  get('second').hidden = !both;
  input('second').disabled = !both;
  get('prediction-label').textContent = both ? 'A delay (ns)' : 'Nominal delay (ns)';
}
input('claim').onchange = updateChoice;

function transfer(practice) {
  form.reset();
  updateChoice();
  const distance = practice ? 120 : 150;
  get('assignment').textContent =
    'The recording cable is ' +
    distance +
    ' m long. Predict the one-way time before meter error. If both explanations still fit, give both possible times. ' +
    (practice ? 'Your first result stays in the notebook.' : 'Your tests are now closed.');
  get('budget').textContent = 'Tests closed';
  get('commit').textContent = practice ? 'Check practice' : 'Lock prediction';
  screen(
    'transfer',
    practice ? 'Practice  /  New length' : '03  /  Blind prediction',
    'Set the ' + distance + ' m delay',
  );
}
get('proceed').onclick = () => {
  if (step === 'result') transfer(false);
};
get('practice').onclick = () => {
  if (step === 'debrief' && !log.practice) transfer(true);
};

form.onsubmit = (e) => {
  e.preventDefault();
  if (step !== 'transfer' || !form.reportValidity() || log.practice) return;
  const practice = !!log.submission;
  const length = practice ? 120 : 150;
  const claim = input('claim').value;
  const answers =
    claim === 'AB'
      ? { A: submitField(form, 'first'), B: submitField(form, 'second') }
      : { [claim]: submitField(form, 'first') };
  const models = forecast(length);
  const fits = supported();
  const correctModel = claim === fits;
  const correctTimes = [...claim].every((key) => answers[key] === models[key]);
  const success = correctModel && correctTimes;
  const unresolved = fits === 'AB';
  const reason = input('reason').value.trim();
  const summary = {
    length,
    claim,
    answers,
    reason,
    models,
    consistentWithEvidence: fits,
    correctModel,
    correctTimes,
    success,
  };
  if (practice) log.practice = summary;
  else log.submission = summary;
  const ranges = [...fits]
    .map(
      (key) =>
        key +
        ' gives ' +
        models[key] +
        ' ns, so a meter could show ' +
        (models[key] - 5) +
        ' to ' +
        (models[key] + 5) +
        ' ns',
    )
    .join('. ');
  const verdict = unresolved
    ? 'Both models fit. A single correction would be a guess.'
    : 'Only ' + fits + ' fits all your readings.';
  get('consequence').textContent = verdict + ' ' + ranges + '.';
  get('math').textContent =
    'For length L in metres, A takes 5L + 100 ns and B takes 6L ns. They agree at 100 m. ' +
    'A 25 m or 175 m cable separates them by 75 ns, more than the combined 10 ns needed to guarantee distinct ranges.';
  const challenge = unresolved
    ? 'Ask for a test farther from 100 m before synchronising.'
    : 'A third explanation could still fit. What would a second receiver tell you?';
  const feedback = [
    !correctModel && 'Recheck each model against every reading using ±5 ns.',
    !correctTimes && 'Compare your arithmetic with the two time rules.',
    challenge,
  ];
  get('rationale').textContent = feedback.filter(Boolean).join(' ');
  get('practice-feedback').textContent = practice
    ? 'This practice leaves your original prediction unchanged.'
    : '';
  get('practice').hidden = practice;
  screen(
    'debrief',
    practice ? 'Practice  /  Debrief' : '04  /  Debrief',
    success
      ? unresolved
        ? 'Good call. Hold the recording.'
        : 'Sensors synchronised.'
      : 'Recording paused for review',
  );
};

get('export').onclick = () => {
  const link = document.createElement('a');
  link.download = 'late-signal-case-' + number + '.json';
  link.href = URL.createObjectURL(
    new Blob([JSON.stringify(log, null, 2) + '\n'], { type: 'application/json' }),
  );
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 1000);
  get('saved').textContent = 'Notebook ready. Save it before starting a new case.';
};
