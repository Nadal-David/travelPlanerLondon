// Affichage des notes. Le contenu du voyage est dans data.js.
const escapeHTML = value => String(value).replace(/[&<>"']/g, character => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[character]);

const map = place => 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(place + ' London');
const link = (label, url) => `<a class="link" href="${escapeHTML(url)}" target="_blank" rel="noopener">${escapeHTML(label)}</a>`;
const note = entry => `<div class="note-content">
  ${entry.route || ''}
  <p>${escapeHTML(entry.text)}</p>
  <div class="links">${entry.links.map(item => link(item.label, item.url)).join('')}</div>
</div>`;

const transportIcon = mode => {
  const paths = {
    plane: '<path d="m22 2-7 20-4-9-9-4 20-7ZM11 13l5-5"/>',
    bus: '<rect x="4" y="3" width="16" height="16" rx="3"/><path d="M4 11h16M8 19v3m8-3v3M7 15h2m6 0h2M4 7H2m18 0h2"/>',
    train: '<rect x="5" y="2" width="14" height="16" rx="4"/><path d="M5 10h14M9 14h.01M15 14h.01M8 18l-3 4m11-4 3 4M9 3h6"/>',
    walk: '<circle cx="14" cy="4" r="2"/><path d="m7 21 3-7m6 7-3-7 1-6m-7 4 3-4h4l3 5h4M10 14l-2-2"/>',
  };
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[mode] || paths.train}</svg>`;
};

const renderJourney = key => {
  const journey = journeys[key];
  if (!journey) return '';
  const sourceLinks = journey.linksFrom ? trip[journey.linksFrom].links : [];
  return `<div class="journey" role="group" aria-label="${escapeHTML(journey.label)}">
    ${journey.duration ? `<p class="journey-duration">${escapeHTML(journey.duration)}</p>` : ''}
    ${journey.notice ? `<p class="journey-notice">${escapeHTML(journey.notice)}</p>` : ''}
    <ol class="journey-legs">${journey.legs.map(leg => `
      <li class="journey-leg ${leg.line ? 'line-' + escapeHTML(leg.line) : ''}">
        <div class="leg-header"><span class="leg-service">${transportIcon(leg.mode)}${escapeHTML(leg.service)}</span><span class="leg-meta">${leg.date ? `<span>${escapeHTML(leg.date)}</span>` : ''}${leg.reserved ? '<span class="leg-reserved">Réservé</span>' : ''}</span></div>
        <div class="leg-route">
          <div class="leg-station">${leg.departure ? `<span class="leg-clock">${escapeHTML(leg.departure)}</span><span class="leg-clock-label">${escapeHTML(leg.departureLabel || 'Départ')}</span>` : ''}<strong>${escapeHTML(leg.from)}</strong></div>
          <span class="leg-connector" aria-hidden="true"></span>
          <div class="leg-station">${leg.arrival ? `<span class="leg-clock">${escapeHTML(leg.arrival)}</span><span class="leg-clock-label">${escapeHTML(leg.arrivalLabel || 'Arrivée')}</span>` : ''}<strong>${escapeHTML(leg.to)}</strong></div>
        </div>
        ${leg.duration ? `<p class="leg-duration">${escapeHTML(leg.duration)}</p>` : ''}
        ${leg.notes ? `<ul class="leg-notes">${leg.notes.map(text => `<li>${escapeHTML(text)}</li>`).join('')}</ul>` : ''}
      </li>`).join('')}</ol>
    ${journey.connections ? `<div class="journey-connections"><span>À Stratford, correspondance selon la destination :</span>${journey.connections.map(connection => `<div class="journey-connection line-${escapeHTML(connection.line)}"><strong>${escapeHTML(connection.service)}</strong><span>${escapeHTML(connection.destination)}</span></div>`).join('')}</div>` : ''}
    ${journey.alternative ? `<p class="journey-alternative">${escapeHTML(journey.alternative)}</p>` : ''}
    ${sourceLinks.length ? `<div class="links">${sourceLinks.map(item => link(item.label, item.url)).join('')}</div>` : ''}
  </div>`;
};

const photoURL = (photo, width) => photo.url || `https://images.pexels.com/photos/${photo.id}/pexels-photo-${photo.id}.jpeg?auto=compress&cs=tinysrgb&w=${width}&q=80`;
const renderPhoto = (key, cover = false) => {
  const photo = photos[key];
  if (!photo) return '';
  const sizes = cover ? '(min-width: 1180px) 902px, (min-width: 1000px) calc(100vw - 278px), (min-width: 650px) calc(100vw - 74px), calc(100vw - 38px)'
    : '(min-width: 1180px) 765px, (min-width: 1000px) calc(100vw - 415px), (min-width: 650px) calc(100vw - 213px), calc(100vw - 137px)';
  return `<figure class="${cover ? 'day-cover' : 'step-photo'} photo-${key}">
    <img src="${escapeHTML(photoURL(photo, 900))}"
      ${photo.id ? `srcset="${[480, 900, 1400].map(width => escapeHTML(photoURL(photo, width)) + ' ' + width + 'w').join(', ')}" sizes="${sizes}"` : ''}
      alt="${escapeHTML(photo.alt)}" width="1400" height="900"
      data-fallback="${escapeHTML(photo.fallback)}" loading="lazy" decoding="async" />
    <figcaption>${escapeHTML(photo.place)}${photo.license ? `<span class="photo-attribution"><a href="${escapeHTML(photo.source)}" target="_blank" rel="noopener">${escapeHTML(photo.author)}</a> · <a href="${escapeHTML(photo.licenseUrl)}" target="_blank" rel="noopener">${escapeHTML(photo.license)}</a> · recadrée</span>` : ''}</figcaption>
  </figure>`;
};

const foodForStep = (day, title) => {
  const indices = day === 0 && title === 'Déjeuner à Covent Garden' ? [0, 1]
    : day === 1 && title === 'Chinatown, Soho, Carnaby' ? [2]
    : day === 2 && title === 'Camden Market & Regent’s Canal' ? [3]
    : day === 3 && title === 'Borough Market' ? [4] : [];
  if (!indices.length) return '';
  return `<details class="step-details"><summary>Adresses et budget</summary>${indices.map(index => {
    const entry = trip.food[index];
    return `<div class="food-note"><h4>${escapeHTML(entry.title)}</h4>${note(entry)}</div>`;
  }).join('')}</details>`;
};

const tabs = document.querySelector('.tabs');
const days = document.querySelector('#days');
const stepJump = document.querySelector('#stepJump');
const jumpItems = document.querySelector('#jumpItems');
const jumpTrigger = document.querySelector('#jumpTrigger');

const jumpTo = id => {
  const target = document.getElementById(id);
  if (!target) return;
  if (target.tagName === 'DETAILS') target.open = true;
  target.scrollIntoView({ block: 'start', behavior: 'instant' });
  target.tabIndex = -1;
  target.focus({ preventScroll: true });
};

const updateStepMenu = index => {
  const day = trip.days[index];
  const groups = [
    { label: 'Repères', items: [
      { id: `day${index}-schedule`, time: 'Vue', label: 'Horaires de la journée' },
      ...(index === 0 ? [{ id: 'day0-arrival', time: 'Arrivée', label: 'Vol et autocar' }] : []),
      { id: `day${index}-hotel`, time: 'Trajet', label: 'Départ de l’hôtel' },
    ] },
    { label: 'Programme', items: day.items.map(([time, title, , , , reserved], step) => ({ id: `day${index}-step${step}`, time, label: title, reserved })) },
    { label: 'À retrouver', items: [
      ...(index === 0 ? [{ id: 'day0-return', time: 'Retour', label: 'Après le feu · hôtel' }] : []),
      { id: `day${index}-rain`, time: 'Pluie', label: 'En cas de pluie' },
    ] },
  ];
  jumpItems.innerHTML = groups.map(group => `<div class="jump-group"><p class="jump-group-label">${escapeHTML(group.label)}</p><ul>${group.items.map(item =>
    `<li><a class="jump-item${item.reserved ? ' jump-item-reserved' : ''}" href="#${escapeHTML(item.id)}" data-jump-target="${escapeHTML(item.id)}"><span class="jump-time">${escapeHTML(item.time)}</span><span class="jump-label">${escapeHTML(item.label)}${item.reserved ? '<small>Réservé</small>' : ''}</span></a></li>`
  ).join('')}</ul></div>`).join('');
  document.querySelector('#jumpDate').textContent = day.date;
  stepJump.open = false;
};

jumpItems.addEventListener('click', event => {
  const target = event.target.closest('a[data-jump-target]');
  if (!target) return;
  event.preventDefault();
  stepJump.open = false;
  jumpTo(target.dataset.jumpTarget);
});
document.querySelector('#jumpClose').addEventListener('click', () => {
  stepJump.open = false;
  jumpTrigger.focus({ preventScroll: true });
});
document.addEventListener('pointerdown', event => {
  if (stepJump.open && !stepJump.contains(event.target)) stepJump.open = false;
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && stepJump.open) {
    event.preventDefault();
    stepJump.open = false;
    jumpTrigger.focus({ preventScroll: true });
  }
});
stepJump.addEventListener('focusout', event => {
  if (!stepJump.contains(event.relatedTarget)) stepJump.open = false;
});

trip.days.forEach((day, index) => {
  const tab = document.createElement('button');
  tab.type = 'button';
  tab.className = 'tab';
  tab.id = 'tab' + index;
  tab.setAttribute('role', 'tab');
  tab.setAttribute('aria-controls', 'day' + index);
  tab.setAttribute('aria-label', day.date + ' : ' + day.title);
  const [weekday, ...date] = day.date.split(' ');
  const thumbnail = photos[dayPhotos[index]];
  tab.innerHTML = `<img class="tab-photo" src="${escapeHTML(photoURL(thumbnail, 160))}" data-fallback="${escapeHTML(thumbnail.fallback)}" alt="" width="48" height="58" loading="lazy" decoding="async" /><span class="tab-copy"><span class="weekday">${escapeHTML(weekday)}</span><span class="date">${escapeHTML(date.join(' '))}</span><span class="tab-title">${escapeHTML(day.title)}</span></span>`;
  tab.addEventListener('click', () => selectDay(index, true));
  tabs.append(tab);

  const panel = document.createElement('article');
  panel.className = 'day';
  panel.id = 'day' + index;
  panel.setAttribute('role', 'tabpanel');
  panel.setAttribute('aria-labelledby', tab.id);
  panel.tabIndex = 0;
  panel.innerHTML = `
    <header class="dayhead">
      ${renderPhoto(dayPhotos[index], true)}
      <h3>${escapeHTML(day.title)}</h3>
      <p class="day-places">${escapeHTML(day.sub)}</p>
      <p class="weather">${escapeHTML(day.weather)}</p>
    </header>
    ${index === 0 ? `<details class="arrival journey-fold" id="day0-arrival" open><summary><span>Arrivée à Londres</span><span class="arrival-time">Nuit du 30 au 31 décembre</span></summary>${renderJourney('arrival')}</details>` : ''}
    <details class="hotel-route journey-fold" id="day${index}-hotel"><summary>Départ de l’hôtel · DLR et métro</summary>${renderJourney('hotel')}</details>
    <ol class="timeline" id="day${index}-schedule">${day.items.map(([time, title, text, places, extra, reserved, extraLabel = 'RDV pointes'], step) => `
      <li id="day${index}-step${step}">
        <span class="time">${escapeHTML(time)}</span>
        <div class="step-content">
          ${reserved ? '<span class="fixed">Réservé</span>' : ''}
          <h4>${escapeHTML(title)}</h4>
          ${stepJourneys[index + '-' + title] ? renderJourney(stepJourneys[index + '-' + title]) : `<p>${escapeHTML(text)}</p>`}
          <div class="links">${places.map(place => link(place, map(place))).join('')}${extra ? link(extraLabel, extra) : ''}</div>
          ${renderPhoto(stepPhotos[index + '-' + title])}
          ${foodForStep(index, title)}
          ${index === 0 && title === 'Dîner tôt' ? `<details class="step-details"><summary>${escapeHTML(trip.fireworksFood.title)}</summary>${note(trip.fireworksFood)}</details>` : ''}
        </div>
      </li>`).join('')}
      ${index === 0 ? `<li class="return-step" id="day0-return"><span class="time">Après<br />le feu</span><div class="step-content"><h4>Retour à l’hôtel</h4>${renderJourney('fireworksReturn')}</div></li>` : ''}
    </ol>
    ${day.warning ? `<p class="day-warning">${escapeHTML(day.warning)}</p>` : ''}
    <details class="rain" id="day${index}-rain"><summary>En cas de pluie</summary><p>${escapeHTML(day.rain)}</p></details>`;
  days.append(panel);
  const pagination = document.createElement('div');
  pagination.className = 'day-pagination';
  const previous = document.createElement('button');
  previous.type = 'button';
  previous.textContent = 'Jour précédent';
  previous.disabled = index === 0;
  previous.addEventListener('click', () => {
    selectDay(index - 1, true);
    days.children[index - 1].focus({ preventScroll: true });
  });
  const next = document.createElement('button');
  next.type = 'button';
  next.textContent = 'Jour suivant';
  next.disabled = index === trip.days.length - 1;
  next.addEventListener('click', () => {
    selectDay(index + 1, true);
    days.children[index + 1].focus({ preventScroll: true });
  });
  pagination.append(previous, next);
  panel.append(pagination);
});

function selectDay(index, scroll = false) {
  if (!Number.isInteger(index) || index < 0 || index >= trip.days.length) return;
  [...tabs.children].forEach((tab, current) => {
    const selected = index === current;
    tab.setAttribute('aria-selected', String(selected));
    tab.tabIndex = selected ? 0 : -1;
    days.children[current].hidden = !selected;
  });
  updateStepMenu(index);
  try { localStorage.setItem('london-day', String(index)); } catch {}
  if (scroll) days.scrollIntoView({ block: 'start', behavior: 'instant' });
}

tabs.addEventListener('keydown', event => {
  if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
  event.preventDefault();
  const count = trip.days.length;
  const current = [...tabs.children].indexOf(document.activeElement);
  const index = event.key === 'Home' ? 0 : event.key === 'End' ? count - 1
    : (current + (event.key === 'ArrowRight' ? 1 : count - 1)) % count;
  selectDay(index, true);
  tabs.children[index].focus({ preventScroll: true });
});

let initialDay = 0;
try { initialDay = Number(localStorage.getItem('london-day')) || 0; } catch {}
selectDay(Math.max(0, Math.min(trip.days.length - 1, Math.trunc(initialDay))));

let checks = {};
try {
  const saved = JSON.parse(localStorage.getItem('london-checklist') || '{}');
  if (saved && typeof saved === 'object' && !Array.isArray(saved)) checks = saved;
} catch {}

const checkEl = document.querySelector('#checklistItems');
trip.checklist.forEach((text, index) => {
  const row = document.createElement('label');
  row.className = 'checkrow';
  const input = document.createElement('input');
  input.type = 'checkbox';
  input.checked = !!checks[index];
  input.addEventListener('change', () => {
    checks[index] = input.checked;
    refreshProgress();
  });
  const label = document.createElement('span');
  label.textContent = text;
  row.append(input, label);
  checkEl.append(row);
});

function refreshProgress() {
  const total = trip.checklist.filter((_, index) => checks[index]).length;
  const progress = document.querySelector('#progress');
  progress.max = trip.checklist.length;
  progress.value = total;
  document.querySelector('#progressLabel').textContent = total + ' / ' + trip.checklist.length;
  try { localStorage.setItem('london-checklist', JSON.stringify(checks)); } catch {}
}
refreshProgress();

document.querySelector('#reset').addEventListener('click', () => {
  checks = {};
  checkEl.querySelectorAll('input').forEach(input => { input.checked = false; });
  refreshProgress();
});
document.querySelector('.print').addEventListener('click', () => window.print());

document.querySelectorAll('img[data-fallback]').forEach(image => {
  const useLocalIllustration = () => {
    image.removeAttribute('srcset');
    if (image.alt) image.alt = 'Illustration de Londres';
    image.src = image.dataset.fallback;
    image.closest('figure')?.classList.add('photo-unavailable');
  };
  image.addEventListener('error', useLocalIllustration, { once: true });
  if (image.complete && image.naturalWidth === 0) useLocalIllustration();
});

// Inclure les notes repliées dans le PDF, puis retrouver l’affichage précédent.
const openedForPrint = new Set();
window.addEventListener('beforeprint', () => {
  document.querySelectorAll('details').forEach(details => {
    if (!details.open) {
      openedForPrint.add(details);
      details.open = true;
    }
  });
});
window.addEventListener('afterprint', () => {
  openedForPrint.forEach(details => { details.open = false; });
  openedForPrint.clear();
});

const navLinks = [...document.querySelectorAll('.nav a')];
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      navLinks.forEach(link => {
        const active = link.hash === '#' + entry.target.id;
        link.classList.toggle('active', active);
        if (active) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
    });
  }, { rootMargin: '-15% 0px -65% 0px', threshold: 0 });
  navLinks.forEach(link => observer.observe(document.querySelector(link.hash)));
}
