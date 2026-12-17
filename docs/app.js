'use strict';

const $ = selector => document.querySelector(selector);
const shapes = {
  game: '<path d="M8 5h8c3 0 4 2 5 6l1 6c.5 3-2 4-4 2l-3-3H9l-3 3c-2 2-4.5 1-4-2l1-6c1-4 2-6 5-6Z"/><path d="M6 10.5h4M8 8.5v4m7-1h.2m2.3-2.3h.2"/>',
  search: '<circle cx="10.5" cy="10.5" r="7.5"/><path d="m16 16 5 5"/>',
  bookmark: '<path d="M5 21V5q0-2 2-2h10q2 0 2 2v16l-7-5z"/>',
  down: '<path d="M12 3v18m-7-7 7 7 7-7"/>',
  right: '<path d="M3 12h18m-7-7 7 7-7 7"/>',
  out: '<path d="M5 19 19 5M5 5h14v14"/>',
  x: '<path d="M6 6l12 12M6 18 18 6"/>',
  shuffle: '<path d="M3 5c9 0 9 14 16 14h2m-3-3 3 3-3 3M3 19q3 0 6-4m5-6q3-4 5-4h2m-3-3 3 3-3 3"/>',
  play: '<rect x="2" y="4" width="20" height="16" rx="4"/><path d="m10 9 5 3-5 3z"/>',
  atom: '<ellipse cx="12" cy="12" rx="12" ry="4.5" transform="rotate(45 12 12)"/><ellipse cx="12" cy="12" rx="12" ry="4.5" transform="rotate(-45 12 12)"/><circle cx="12" cy="12" r="1"/>',
  check: '<rect x="4" y="4" width="16" height="18" rx="3"/><rect x="9" y="2" width="6" height="4" rx="1" fill="var(--tint)"/><path d="m8 13 3 3 5-6"/>',
  wave: '<path d="M1 12q5-17 11 0t11 0M2 12h20" />',
  layers: '<path d="m2 7 10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5"/>',
  people: '<circle cx="9" cy="8" r="4"/><path d="M2 21v-2a7 5 0 0 1 14 0v2M16 4a4 4 0 0 1 0 8m2 3q4 1 4 6"/>',
  target: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
  pen: '<path d="M3 21l1-6L17 2l5 5L9 20zM14 5l5 5M3 21h18"/>',
  book: '<path d="M12 6Q8 3 2 4v15q6-1 10 2 4-3 10-2V4q-6-1-10 2v15"/>',
  chat: '<path d="M2 6q0-3 3-3h14q3 0 3 3v9q0 3-3 3H9l-6 4V6M7 9h10M7 13h6"/>'
};
const icon = key => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${shapes[key]}</svg>`;
document.querySelectorAll('[data-icon]').forEach(el => el.innerHTML = icon(el.dataset.icon));
const tag = item => `<div class="tag" data-icon="${item.icon}">${icon(item.icon)}${item.category}</div>`;
const url = file => file.startsWith('https://') ? file :
  'https://github.com/ph7klw76/creative_teaching_methods/blob/main/' + file.split('/').map(encodeURIComponent).join('/');

const storageKey = 'creative-teaching.saved.v1';
let saved = new Set();
try {
  const ids = JSON.parse(localStorage.getItem(storageKey));
  if (Array.isArray(ids)) saved = new Set(ids.filter(id => resources.some(r => r.id === id)));
} catch { /* Bookmarks still work in memory if browser storage is unavailable. */ }

let filter = 'All';
const filters = ['All', ...new Set(resources.map(r => r.category)), 'Saved'];
$('#filters').innerHTML = filters.map(label => label === 'Saved'
  ? `<button data-filter="Saved" class="saved">${icon('bookmark')}Saved <span></span></button>`
  : `<button data-filter="${label}">${label}</button>`).join('');

const cards = resources.map(r => {
  const card = document.createElement('article');
  card.innerHTML = `<div class="meta">${tag(r)}
      <button class="save" aria-label="Save ${r.title}">${icon('bookmark')}</button></div>
    <h3><a href="#${r.id}">${r.title}</a></h3>
    <p>${r.summary}</p>
    <div class="card-end">${r.format}${icon('right')}</div>`;
  $('#grid').append(card);
  const button = card.querySelector('button');
  button.onclick = () => {
    if (saved.has(r.id)) saved.delete(r.id);
    else saved.add(r.id);
    try { localStorage.setItem(storageKey, JSON.stringify([...saved])); } catch {}
    update();
    if (card.hidden) $('.saved').focus();
  };
  return { card, button, resource:r, text:JSON.stringify(r).toLowerCase() };
});

function update() {
  const terms = $('#search').value.toLowerCase().trim().split(/\s+/);
  let count = 0;
  for (const {card, button, resource, text} of cards) {
    const bookmarked = saved.has(resource.id);
    button.setAttribute('aria-pressed', bookmarked);
    button.title = bookmarked ? 'Remove bookmark' : 'Save resource';
    const matches = filter === 'All' || filter === resource.category || (filter === 'Saved' && bookmarked);
    card.hidden = !matches || !terms.every(term => text.includes(term));
    if (!card.hidden) count++;
  }
  $('#filters').querySelectorAll('button').forEach(el => el.setAttribute('aria-pressed', el.dataset.filter === filter));
  $('.saved span').textContent = saved.size || '';
  $('#count').textContent = count;
  $('#empty').hidden = !!count;
  $('#empty p').textContent = filter === 'Saved' && !saved.size
    ? 'Use the bookmark icon on a resource to save it here.' : 'Try a shorter search or another topic.';
}
$('#filters').onclick = e => {
  const btn = e.target.closest('button');
  if (btn) { filter = btn.dataset.filter; update(); }
};
$('#search').oninput = update;
$('#reset').onclick = () => {
  filter = 'All';
  $('#search').value = '';
  update();
  $('#search').focus();
};
update();

function setupPicker() {
  $('#activity').append($('#picker').content.cloneNode(true));
  const input = $('#names');
  const result = $('output');
  let remaining;
  function restart() {
    remaining = [...new Set(input.value.split(/\r?\n/).map(name => name.trim()).filter(Boolean))];
    result.textContent = remaining.length ? remaining.length + ' ready to draw' : 'Ready to draw';
    $('#draw').disabled = false;
  }
  $('#restart').onclick = restart;
  input.oninput = restart;
  restart();
  $('#draw').onclick = () => {
    if (!remaining.length) {
      result.textContent = 'Enter a name or group first.';
      input.focus();
      return;
    }
    const [name] = remaining.splice(Math.floor(Math.random() * remaining.length), 1);
    result.textContent = name + ' · ' + (remaining.length ? remaining.length + ' left' : 'Round complete');
    $('#draw').disabled = !remaining.length;
  };
}

function setupCourse(item) {
  $('#activity').append($('#course-tools').content.cloneNode(true));
  $('.prompt').before($('#course-form').content.cloneNode(true));
  const [original, customise] = document.querySelectorAll('.choices button');
  const brief = $('.brief');
  const field = name => brief.querySelector('[name="' + name + '"]').value.trim() || '[' + name + ']';
  function refresh() {
    const extra = brief.hidden ? '' : `

Course topic: ${field('topic')}
Student level: ${field('level')}
Duration: ${field('duration')}
Prerequisites: ${field('prior')}.
Use these materials: ${field('sources')}.
Learning outcome: ${field('outcome')}

Map each week to a student prediction, an activity, feedback and evidence of understanding. Start with one pilot lesson. State assumptions and units, check the Python model independently and use the same comparison in the visuals, H5P questions and notebook. End with an unfamiliar case for students to explain.

Give me a local preview, editable sources and the checks you actually ran. Flag missing inputs. Keep this draft local until I request publication.`;
    $('.prompt p').textContent = item.prompt + extra;
    $('#copy').textContent = 'Copy prompt';
  }
  function select(custom) {
    original.setAttribute('aria-pressed', !custom);
    customise.setAttribute('aria-pressed', custom);
    brief.hidden = !custom;
    refresh();
  }
  original.onclick = () => select(false);
  customise.onclick = () => select(true);
  brief.oninput = refresh;
}

const modal = $('dialog');
const detail = $('#detail');
const baseTitle = document.title;
let courseView;
function resourceLink([name, file], style) {
  return `<a class="${style}" href="${url(file)}" target="_blank" rel="noopener noreferrer">${name} ${icon('out')}</a>`;
}
function renderRoute() {
  const id = location.hash.slice(1);
  const item = resources.find(r => r.id === id);
  // Keep the lecturer's edited brief intact while they inspect the worked example.
  if (id === 'sif3008-band-folding' && detail.querySelector('.brief')) {
    courseView = [...detail.childNodes];
  }
  if (id === 'university-physics-course' && courseView) {
    detail.replaceChildren(...courseView);
    courseView = null;
  } else if (id === 'about') {
    detail.replaceChildren($('#about').content.cloneNode(true));
  } else if (item) {
    detail.innerHTML = `${tag(item)}<h2 id="detail-title">${item.title}</h2>
      <p>${item.summary}</p>
      <div id="activity">${item.featuredLink ? resourceLink(item.featuredLink, 'button primary') : ''}</div>
      <h3>${item.heading || 'Try it in class'}</h3>
      <ol>${item.steps.map((step, i) => `<li>${item.stepLinks?.[i] ? resourceLink(item.stepLinks[i], 'step-link') : ''}${step}</li>`).join('')}</ol>
      ${item.promptHeading ? '<h3>' + item.promptHeading + '</h3>' : ''}
      ${item.prompt ? '<div class="prompt"><p>' + item.prompt + '</p><button id="copy">Copy prompt</button></div>' : ''}
      ${item.links.map((link, i) => resourceLink(link, i || item.featuredLink ? 'button' : 'button primary')).join('')}`;
    if (item.prompt) $('#copy').onclick = async e => {
      const button = e.currentTarget;
      try {
        await navigator.clipboard.writeText($('.prompt p').textContent);
        button.textContent = 'Copied!';
      } catch {
        window.getSelection().selectAllChildren($('.prompt p'));
        button.textContent = 'Select and copy the prompt above';
      }
    };
    if (item.id === 'name-picker') setupPicker();
    if (item.id === 'physics-discovery-game') setupDiscovery($('#activity'));
    if (item.id === 'university-physics-course') setupCourse(item);
  } else {
    modal.close();
    courseView = null;
    detail.replaceChildren();
    document.title = baseTitle;
    return;
  }
  document.title = $('#detail-title').textContent + ' · Creative Teaching Methods';
  if (!modal.open) modal.showModal();
  else $('#close').focus();
  modal.scrollTop = 0;
}
function closeDialog() {
  if (history.state?.fromLibrary) history.back();
  else {
    history.replaceState(null, '', location.pathname + location.search);
    renderRoute();
  }
}
function openResource(hash) {
  history.pushState({ fromLibrary:true }, '', hash);
  renderRoute();
}
document.addEventListener('click', e => {
  const link = e.target.closest('a[href^="#"]');
  if (!link || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
  if (link.hash === '#about' || resources.some(r => '#' + r.id === link.hash)) {
    e.preventDefault();
    openResource(link.hash);
  }
});
$('#random').onclick = () => openResource('#' + resources[Math.floor(Math.random() * resources.length)].id);
$('#close').onclick = closeDialog;
modal.oncancel = e => { e.preventDefault(); closeDialog(); };
modal.onclick = e => { if (e.target === modal) closeDialog(); };
window.addEventListener('popstate', renderRoute);
renderRoute();
