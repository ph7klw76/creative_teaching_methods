'use strict';

// The packaging script embeds the same template for offline use via file://.
const discoveryPrompt = "Use $physics-discovery-game to build a complete, playable undergraduate physics investigation. If the skill is unavailable, follow this brief directly.\n\nPhysics topic — [your physics topic]\n\nI want students to decide what evidence could change their minds. Use my course materials and constraints where supplied. If the topic is broad, choose a tractable puzzle within it. Unless I specify otherwise, make one 30-minute browser mission for undergraduates. State sensible assumptions and proceed. If no topic has been given, ask for it.\n\n1. Open with an original incident. Someone must act on a prediction. Show an anomalous reading and two plausible explanations that fit it. Give the student a concrete role, a free first observation and a clear next action. Conceal the governing equation and the answer until debrief. Use real physics unless I explicitly request a fictional law.\n\n2. Build the experiment. Let students change a variable, hold others fixed, take measurements, repeat trials and inspect an accessible plot, table and notebook. Label units and simulated data. Model uncertainty and a relevant source of error. Give choices a visible cost and reserve enough budget to finish. Use reproducible scenarios. Make sure a weak test and an affordable decisive test both exist, or explicitly teach why the evidence is insufficient.\n\n3. Make students risk being wrong. Ask for their own model and a serious rival, a prediction from each and a result that would challenge their favourite. Record the proposed test and its justification before revealing the reading. Preserve the original forecasts. Ask what the evidence supports, what remains unresolved and how they would revise the model. Offer hints that guide experimental design without disclosing the answer.\n\n4. Test transfer. Freeze the revised model and collect predictions with units and justified uncertainty for unseen cases before showing solutions. Let the outcome affect the story. If viable models imply different actions, accept conditional forecasts and a justified decision to wait. Give informative feedback, a practice retry that preserves the submitted result and a fresh challenge. Reward careful controls, model quality, falsification, revision, uncertainty and predictive performance. Accept alternative models supported by the data. Keep speed, storytelling rewards and assessment separate.\n\n5. Make it usable. Match the visualisation to the physics. Include keyboard and touch controls, phone and desktop layouts, reduced motion, text alternatives and an exportable evidence report. Keep optional media skippable. For a campaign, connect the missions through a larger mystery and change the scientific challenge in each one.\n\n6. Deliver working code, local launch instructions, an instructor key with equations, assumptions and independent checks, and a rubric with examples. Test units, limits, reproducibility, numerical convergence where applicable, blind-case isolation, first-time use, a wrong turn, recovery and export. Play through every requested mission, fix failures and report actual test results and limitations. Label simulated pilots honestly. Keep the build local unless I request publication.";

function setupDiscovery(container) {
  container.append(document.querySelector('#discovery-builder').content.cloneNode(true));
  const get = selector => container.querySelector(selector);
  const field = key => get('[name="' + key + '"]');
  const value = key => field(key).value.trim();
  const preview = get('[readonly]');
  const status = get('[role="status"]');
  const topic = field('topic');

  function refresh() {
    const short = field('format').selectedIndex === 1;
    const time = field('time');
    if (short !== time.disabled) {
      if (short) time.dataset.previous = time.value;
      time.value = short ? '5 minutes' : time.dataset.previous || '';
      time.disabled = short;
    }
    time.placeholder = value('format') ? 'Optional duration' : '30 minutes';
    const lines = ['Physics topic — ' + (value('topic') || '[your physics topic]')];
    for (const [key, label] of [['level','Class'], ['time','Time available'], ['goal','Learning outcome']]) {
      if (value(key)) lines.push(label + ' — ' + value(key));
    }
    if (value('format')) lines.push(value('format'));
    if (value('media')) lines.push(value('media'));
    if (value('notes')) lines.push('My constraints and context — ' + value('notes'));
    let template = discoveryPrompt;
    const intro = 'Unless I specify otherwise, make one 30-minute browser mission for undergraduates.';
    if (value('format') || value('time')) {
      template = template.replace(intro, () => value('format')
        ? 'Use the requested browser game format. Adapt the pace to the class.'
        : 'Make one browser mission. Adapt the pace to the class.');
    }
    preview.value = template.replace('Physics topic — [your physics topic]', () => lines.join('\n'));
    status.textContent = '';
    topic.removeAttribute('aria-invalid');
  }
  get('.game-brief').oninput = refresh;
  for (const button of container.querySelectorAll('.game-presets button')) {
    button.onclick = () => {
      topic.value = button.textContent;
      refresh();
      topic.focus();
    };
  }
  function ready() {
    refresh();
    if (value('topic')) return true;
    topic.setAttribute('aria-invalid', 'true');
    status.textContent = 'Enter a physics topic or choose one of the examples.';
    topic.focus();
    return false;
  }
  get('[data-copy]').onclick = async () => {
    if (!ready()) return;
    const text = preview.value;
    try {
      await navigator.clipboard.writeText(text);
      if (preview.value === text) status.textContent = 'Prompt copied. Paste it into your coding assistant.';
    } catch {
      get('.game-preview').open = true;
      preview.focus();
      preview.select();
      status.textContent = 'Select Copy on your device, or press Ctrl+C or ⌘C.';
    }
  };
  get('[data-save]').onclick = () => {
    if (!ready()) return;
    const link = document.createElement('a');
    link.href = URL.createObjectURL(new Blob([preview.value + '\n'], {type:'text/plain;charset=utf-8'}));
    link.download = 'my-physics-game-prompt.txt';
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 1000);
    status.textContent = 'Your prompt is ready as a text file.';
  };
  refresh();
}
