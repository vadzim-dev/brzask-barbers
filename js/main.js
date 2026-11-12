const SERVICES = [
  { id: 'cut', price: 90, minutes: 45 },
  { id: 'combo', price: 140, minutes: 75 },
  { id: 'beard', price: 60, minutes: 30 },
  { id: 'shave', price: 80, minutes: 40 },
  { id: 'buzz', price: 50, minutes: 25 },
  { id: 'kids', price: 60, minutes: 30 }
];

const BARBERS = [
  { id: 'kuba', langs: ['pl', 'en'], tone: 'neon' },
  { id: 'ola', langs: ['pl', 'en', 'ru'], tone: 'brass' },
  { id: 'artem', langs: ['ua', 'ru', 'pl'], tone: 'mint' }
];

const HOURS = {
  0: null,
  1: [9, 20],
  2: [9, 20],
  3: [9, 20],
  4: [9, 20],
  5: [9, 20],
  6: [9, 17]
};

const STORAGE_LANG = 'brzask.lang';
const STORAGE_BOOKINGS = 'brzask.bookings';
const SLOT_STEP = 30;
const DAYS_AHEAD = 14;

const state = {
  lang: 'pl',
  step: 0,
  service: null,
  barber: null,
  date: null,
  time: null,
  form: { name: '', phone: '', note: '', consent: false },
  errors: {},
  done: null
};

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

function dict() {
  return I18N[state.lang];
}

function t(path, vars = {}) {
  const value = path.split('.').reduce((node, key) => (node ? node[key] : undefined), dict());
  if (typeof value !== 'string') return value;
  return value.replace(/\{(\w+)\}/g, (_, key) => (key in vars ? vars[key] : `{${key}}`));
}

function escapeHtml(text) {
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function storageGet(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function storageSet(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {}
}

function warsawNow() {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Europe/Warsaw',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    weekday: 'short',
    hourCycle: 'h23'
  }).formatToParts(new Date());
  const get = type => parts.find(part => part.type === type).value;
  const weekdays = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
  return {
    year: +get('year'),
    month: +get('month'),
    day: +get('day'),
    minutes: +get('hour') * 60 + +get('minute'),
    weekday: weekdays[get('weekday')]
  };
}

function hhmm(minutes) {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return `${h}:${String(m).padStart(2, '0')}`;
}

function dayKey(date) {
  return date.toISOString().slice(0, 10);
}

function upcomingDays() {
  const now = warsawNow();
  return Array.from({ length: DAYS_AHEAD }, (_, i) => new Date(Date.UTC(now.year, now.month - 1, now.day + i, 12)));
}

function formatDay(key, options) {
  const [y, m, d] = key.split('-').map(Number);
  return new Intl.DateTimeFormat(dict().locale, { timeZone: 'UTC', ...options }).format(new Date(Date.UTC(y, m - 1, d, 12)));
}

function hash(text) {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

function bookings() {
  return storageGet(STORAGE_BOOKINGS, []);
}

function isTaken(barberId, key, start, length) {
  if (hash(`${key}|${barberId}|${start}`) % 100 < 38) return true;
  return bookings().some(b => {
    if (b.barber !== barberId || b.date !== key) return false;
    const service = SERVICES.find(s => s.id === b.service);
    return start < b.time + service.minutes && b.time < start + length;
  });
}

function freeBarberFor(key, start, length) {
  const pool = state.barber && state.barber !== 'any' ? BARBERS.filter(b => b.id === state.barber) : BARBERS;
  return pool.find(b => !isTaken(b.id, key, start, length));
}

function slotsFor(key) {
  const [y, m, d] = key.split('-').map(Number);
  const weekday = new Date(Date.UTC(y, m - 1, d, 12)).getUTCDay();
  const hours = HOURS[weekday];
  if (!hours) return null;
  const service = SERVICES.find(s => s.id === state.service);
  const length = service ? service.minutes : 30;
  const now = warsawNow();
  const todayKey = dayKey(new Date(Date.UTC(now.year, now.month - 1, now.day, 12)));
  const slots = [];
  for (let start = hours[0] * 60; start + length <= hours[1] * 60; start += SLOT_STEP) {
    const past = key === todayKey && start <= now.minutes + 30;
    slots.push({ start, free: !past && Boolean(freeBarberFor(key, start, length)) });
  }
  return slots;
}

function applyStatic() {
  document.documentElement.lang = state.lang;
  $$('[data-i18n]').forEach(el => {
    const value = t(el.dataset.i18n);
    if (typeof value === 'string') el.textContent = value;
  });
  $$('[data-lang]').forEach(btn => btn.setAttribute('aria-pressed', String(btn.dataset.lang === state.lang)));
}

function renderStatus() {
  const now = warsawNow();
  const today = HOURS[now.weekday];
  const el = $('#status');
  if (today && now.minutes >= today[0] * 60 && now.minutes < today[1] * 60) {
    el.className = 'status status--open';
    el.textContent = t('status.open', { time: `${today[1]}:00` });
    return;
  }
  for (let offset = 0; offset < 8; offset++) {
    const weekday = (now.weekday + offset) % 7;
    const hours = HOURS[weekday];
    if (!hours) continue;
    if (offset === 0 && now.minutes >= hours[0] * 60) continue;
    const day = offset === 0 ? t('status.today') : offset === 1 ? t('status.tomorrow') : t('status.days')[weekday];
    el.className = 'status status--closed';
    el.textContent = t('status.closed', { day, time: `${hours[0]}:00` });
    return;
  }
}

function renderServices() {
  $('#services').innerHTML = SERVICES.map(service => {
    const copy = t(`services.items.${service.id}`);
    return `
      <li class="menu__row">
        <div class="menu__text">
          <h3>${copy.name}</h3>
          <p>${copy.desc}</p>
        </div>
        <span class="menu__leader" aria-hidden="true"></span>
        <span class="menu__time">${t('services.minutes', { n: service.minutes })}</span>
        <span class="menu__price">${service.price} zł</span>
        <button type="button" class="menu__book" data-book-service="${service.id}">${t('services.book')}</button>
      </li>`;
  }).join('');
}

function renderBarbers() {
  $('#barbers').innerHTML = BARBERS.map(barber => {
    const copy = t(`barbers.people.${barber.id}`);
    const langs = barber.langs.map(code => t(`barbers.langs.${code}`)).join(', ');
    return `
      <article class="barber barber--${barber.tone}">
        <div class="barber__tile" aria-hidden="true">${copy.name.charAt(0)}</div>
        <h3>${copy.name}</h3>
        <p class="barber__role">${copy.role}</p>
        <p>${copy.bio}</p>
        <p class="barber__langs">${t('barbers.speaks', { langs })}</p>
        <button type="button" class="btn btn--line btn--small" data-book-barber="${barber.id}">${t('barbers.book', { name: copy.to })}</button>
      </article>`;
  }).join('');
}

function renderQuotes() {
  $('#quotes').innerHTML = t('reviews.items').map(item => `
    <figure class="quote">
      <blockquote>${item.text}</blockquote>
      <figcaption>${item.who}</figcaption>
    </figure>`).join('');
}

function renderHours() {
  const now = warsawNow();
  const order = [1, 2, 3, 4, 5, 6, 0];
  const names = new Intl.DateTimeFormat(dict().locale, { weekday: 'long', timeZone: 'UTC' });
  $('#hours').innerHTML = order.map(weekday => {
    const label = names.format(new Date(Date.UTC(2026, 0, 4 + weekday, 12)));
    const hours = HOURS[weekday];
    const value = hours ? `${hours[0]}:00–${hours[1]}:00` : t('visit.closed');
    const current = weekday === now.weekday ? ' class="is-today"' : '';
    return `<tr${current}><th scope="row">${label}</th><td>${value}</td></tr>`;
  }).join('');
}

function renderFaq() {
  $('#faqList').innerHTML = t('faq.items').map(item => `
    <details class="faq__item">
      <summary>${item.q}</summary>
      <p>${item.a}</p>
    </details>`).join('');
}

function stepReady(step) {
  if (step === 0) return Boolean(state.service);
  if (step === 1) return Boolean(state.barber);
  if (step === 2) return Boolean(state.date && state.time !== null);
  return true;
}

function renderSteps() {
  const labels = t('booking.steps');
  $('#steps').innerHTML = labels.map((label, i) => {
    const reachable = i === 0 || [...Array(i).keys()].every(stepReady);
    const status = i === state.step ? 'is-current' : i < state.step ? 'is-done' : '';
    return `
      <li class="${status}">
        <button type="button" data-step="${i}" ${reachable && !state.done ? '' : 'disabled'} ${i === state.step ? 'aria-current="step"' : ''}>
          <span class="steps__n">${i + 1}</span>${label}
        </button>
      </li>`;
  }).join('');
}

function panelService() {
  return `
    <h3 class="panel__title">${t('booking.chooseService')}</h3>
    <div class="choices">
      ${SERVICES.map(service => {
        const copy = t(`services.items.${service.id}`);
        return `
          <button type="button" class="choice" data-pick-service="${service.id}" aria-pressed="${state.service === service.id}">
            <span class="choice__name">${copy.name}</span>
            <span class="choice__meta">${t('services.minutes', { n: service.minutes })}</span>
            <span class="choice__price">${service.price} zł</span>
          </button>`;
      }).join('')}
    </div>`;
}

function panelBarber() {
  const options = [{ id: 'any', name: t('booking.any'), note: t('booking.anyNote'), tone: 'any' }].concat(
    BARBERS.map(b => ({ id: b.id, name: t(`barbers.people.${b.id}.name`), note: t(`barbers.people.${b.id}.role`), tone: b.tone }))
  );
  return `
    <h3 class="panel__title">${t('booking.chooseBarber')}</h3>
    <div class="choices choices--people">
      ${options.map(option => `
        <button type="button" class="choice choice--person" data-pick-barber="${option.id}" aria-pressed="${state.barber === option.id}">
          <span class="choice__badge choice__badge--${option.tone}" aria-hidden="true">${option.id === 'any' ? '*' : option.name.charAt(0)}</span>
          <span class="choice__name">${option.name}</span>
          <span class="choice__meta">${option.note}</span>
        </button>`).join('')}
    </div>`;
}

function panelTime() {
  const days = upcomingDays();
  if (!state.date) {
    const firstOpen = days.find(d => {
      const slots = slotsFor(dayKey(d));
      return slots && slots.some(s => s.free);
    });
    state.date = dayKey(firstOpen || days[0]);
  }
  const slots = slotsFor(state.date);
  const dayButtons = days.map((date, i) => {
    const key = dayKey(date);
    const closed = !HOURS[date.getUTCDay()];
    const top = i === 0 ? t('booking.today') : i === 1 ? t('booking.tomorrow') : formatDay(key, { weekday: 'short' });
    return `
      <button type="button" class="day" data-pick-day="${key}" aria-pressed="${state.date === key}" ${closed ? 'data-closed="true"' : ''}>
        <span class="day__name">${top}</span>
        <span class="day__num">${formatDay(key, { day: 'numeric' })}</span>
        <span class="day__month">${formatDay(key, { month: 'short' })}</span>
      </button>`;
  }).join('');

  let slotHtml;
  if (!slots) {
    slotHtml = `<p class="panel__empty">${t('booking.closed')}</p>`;
  } else if (!slots.some(s => s.free)) {
    slotHtml = `<p class="panel__empty">${t('booking.noSlots')}</p>`;
  } else {
    slotHtml = `<div class="slots">${slots.map(slot => `
      <button type="button" class="slot" data-pick-time="${slot.start}" aria-pressed="${state.time === slot.start}" ${slot.free ? '' : 'disabled'}>${hhmm(slot.start)}</button>`).join('')}
    </div>`;
  }

  return `
    <h3 class="panel__title">${t('booking.chooseTime')}</h3>
    <div class="days" role="group">${dayButtons}</div>
    ${slotHtml}`;
}

function panelDetails() {
  const f = state.form;
  const err = state.errors;
  const field = (id, label, input, error) => `
    <div class="field ${error ? 'field--error' : ''}">
      <label for="${id}">${label}</label>
      ${input}
      ${error ? `<p class="field__error" id="${id}-error">${error}</p>` : ''}
    </div>`;
  return `
    <h3 class="panel__title">${t('booking.yourDetails')}</h3>
    <form class="form" id="detailsForm" novalidate>
      ${field('f-name', t('booking.name'), `<input id="f-name" name="name" autocomplete="given-name" value="${escapeHtml(f.name)}" ${err.name ? 'aria-invalid="true" aria-describedby="f-name-error"' : ''}>`, err.name)}
      ${field('f-phone', t('booking.phone'), `<input id="f-phone" name="phone" type="tel" inputmode="tel" autocomplete="tel" placeholder="+48 600 123 456" value="${escapeHtml(f.phone)}" ${err.phone ? 'aria-invalid="true" aria-describedby="f-phone-error"' : ''}>`, err.phone)}
      ${field('f-note', t('booking.note'), `<textarea id="f-note" name="note" rows="3" placeholder="${escapeHtml(t('booking.notePh'))}">${escapeHtml(f.note)}</textarea>`)}
      <div class="field field--check ${err.consent ? 'field--error' : ''}">
        <label class="check">
          <input type="checkbox" name="consent" ${f.consent ? 'checked' : ''}>
          <span>${t('booking.consent')}</span>
        </label>
        ${err.consent ? `<p class="field__error">${err.consent}</p>` : ''}
      </div>
    </form>`;
}

function panelDone() {
  const b = state.done;
  const service = t(`services.items.${b.service}.name`);
  const barber = t(`barbers.people.${b.barber}.name`);
  const when = t('booking.at', { date: formatDay(b.date, { weekday: 'long', day: 'numeric', month: 'long' }), time: hhmm(b.time) });
  return `
    <div class="done">
      <div class="done__mark" aria-hidden="true"></div>
      <h3 class="panel__title">${t('booking.okTitle')}</h3>
      <p>${t('booking.okText', { when, barber })}</p>
      <p class="done__code"><span>${t('booking.okCode')}</span><strong>${b.code}</strong></p>
      <p class="done__service">${service}</p>
      <div class="done__actions">
        <button type="button" class="btn btn--dark" data-ics="${b.code}">${t('booking.ics')}</button>
        <button type="button" class="btn btn--line" data-again>${t('booking.again')}</button>
      </div>
    </div>`;
}

function renderPanel() {
  const panel = $('#panel');
  const nav = $('#bookingNav');
  if (state.done) {
    panel.innerHTML = panelDone();
    nav.hidden = true;
    return;
  }
  nav.hidden = false;
  panel.innerHTML = [panelService, panelBarber, panelTime, panelDetails][state.step]();
  $('#backBtn').hidden = state.step === 0;
  const next = $('#nextBtn');
  next.textContent = state.step === 3 ? t('booking.confirm') : t('booking.next');
  next.disabled = !stepReady(state.step);
}

function renderTicket() {
  const ticket = $('#ticket');
  const service = SERVICES.find(s => s.id === state.service);
  if (!service) {
    ticket.innerHTML = `
      <h3>${t('booking.summary')}</h3>
      <p class="ticket__empty">${t('booking.empty')}</p>`;
    return;
  }
  const barber = state.done
    ? t(`barbers.people.${state.done.barber}.name`)
    : state.barber === 'any' ? t('booking.any') : state.barber ? t(`barbers.people.${state.barber}.name`) : '—';
  const when = state.date && state.time !== null
    ? t('booking.at', { date: formatDay(state.date, { weekday: 'short', day: 'numeric', month: 'short' }), time: hhmm(state.time) })
    : '—';
  ticket.innerHTML = `
    <h3>${t('booking.summary')}</h3>
    <dl>
      <div><dt>${t('booking.sService')}</dt><dd>${t(`services.items.${service.id}.name`)}</dd></div>
      <div><dt>${t('booking.sBarber')}</dt><dd>${barber}</dd></div>
      <div><dt>${t('booking.sWhen')}</dt><dd>${when}</dd></div>
    </dl>
    <p class="ticket__total"><span>${t('booking.sTotal')}</span><strong>${service.price} zł</strong></p>`;
}

function renderMine() {
  const list = bookings().sort((a, b) => (a.date + hhmm(a.time).padStart(5, '0')).localeCompare(b.date + hhmm(b.time).padStart(5, '0')));
  const box = $('#mine');
  box.hidden = list.length === 0;
  $('#mineList').innerHTML = list.map(b => `
    <li>
      <span class="mine__when">${t('booking.at', { date: formatDay(b.date, { weekday: 'short', day: 'numeric', month: 'short' }), time: hhmm(b.time) })}</span>
      <span class="mine__what">${t(`services.items.${b.service}.name`)}, ${t(`barbers.people.${b.barber}.name`)}</span>
      <span class="mine__code">${b.code}</span>
      <button type="button" class="btn btn--line btn--small" data-cancel="${b.code}">${t('booking.cancel')}</button>
    </li>`).join('');
}

function renderBooking() {
  renderSteps();
  renderPanel();
  renderTicket();
  renderMine();
}

function renderAll() {
  applyStatic();
  renderStatus();
  renderServices();
  renderBarbers();
  renderQuotes();
  renderHours();
  renderFaq();
  renderBooking();
}

function goTo(step, focus = true) {
  state.step = step;
  state.errors = {};
  renderBooking();
  if (focus) $('#panel').focus({ preventScroll: true });
}

function readForm() {
  const form = $('#detailsForm');
  if (!form) return;
  state.form = {
    name: form.name.value.trim(),
    phone: form.phone.value.trim(),
    note: form.note.value.trim(),
    consent: form.consent.checked
  };
}

function validate() {
  const errors = {};
  const digits = state.form.phone.replace(/[^\d]/g, '');
  if (state.form.name.length < 2) errors.name = t('booking.errName');
  if (digits.length < 9 || digits.length > 15) errors.phone = t('booking.errPhone');
  if (!state.form.consent) errors.consent = t('booking.errConsent');
  state.errors = errors;
  return Object.keys(errors).length === 0;
}

function makeCode() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let code = 'BRZ-';
  for (let i = 0; i < 4; i++) code += chars[Math.floor(Math.random() * chars.length)];
  return code;
}

function confirmBooking() {
  readForm();
  if (!validate()) {
    renderPanel();
    const first = $('[aria-invalid="true"], .field--error input');
    if (first) first.focus();
    return;
  }
  const service = SERVICES.find(s => s.id === state.service);
  const barber = freeBarberFor(state.date, state.time, service.minutes);
  if (!barber) {
    state.time = null;
    goTo(2);
    return;
  }
  const booking = {
    code: makeCode(),
    service: service.id,
    barber: barber.id,
    date: state.date,
    time: state.time,
    name: state.form.name,
    phone: state.form.phone,
    note: state.form.note,
    createdAt: new Date().toISOString()
  };
  storageSet(STORAGE_BOOKINGS, bookings().concat(booking));
  state.done = booking;
  renderBooking();
  $('#panel').focus({ preventScroll: true });
}

function resetBooking() {
  Object.assign(state, {
    step: 0,
    service: null,
    barber: null,
    date: null,
    time: null,
    form: { ...state.form, note: '' },
    errors: {},
    done: null
  });
  renderBooking();
}

function downloadIcs(code) {
  const b = bookings().find(item => item.code === code) || state.done;
  if (!b) return;
  const service = SERVICES.find(s => s.id === b.service);
  const stamp = d => d.replace(/-/g, '');
  const time = m => `${String(Math.floor(m / 60)).padStart(2, '0')}${String(m % 60).padStart(2, '0')}00`;
  const now = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d+/, '');
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Brzask Barbers//Booking//PL',
    'BEGIN:VEVENT',
    `UID:${b.code}@brzask-barbers`,
    `DTSTAMP:${now}`,
    `DTSTART;TZID=Europe/Warsaw:${stamp(b.date)}T${time(b.time)}`,
    `DTEND;TZID=Europe/Warsaw:${stamp(b.date)}T${time(b.time + service.minutes)}`,
    `SUMMARY:Brzask Barbers: ${t(`services.items.${b.service}.name`)}`,
    `DESCRIPTION:${t('booking.okCode')}: ${b.code}`,
    `LOCATION:${t('visit.address')}`,
    'END:VEVENT',
    'END:VCALENDAR'
  ];
  const blob = new Blob([lines.join('\r\n')], { type: 'text/calendar' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = `brzask-${b.code}.ics`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(link.href), 1000);
}

let toastTimer;
function toast(message) {
  const el = $('#toast');
  el.textContent = message;
  el.classList.add('is-visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('is-visible'), 3200);
}

function scrollToBooking() {
  $('#rezerwacja').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
}

function startBooking({ service, barber }) {
  if (state.done) resetBooking();
  if (service) state.service = service;
  if (barber) state.barber = barber;
  state.time = null;
  const step = !state.service ? 0 : !state.barber ? 1 : 2;
  goTo(step, false);
  scrollToBooking();
}

function bindEvents() {
  document.addEventListener('click', event => {
    const target = event.target.closest('button, a');
    if (!target) return;
    const d = target.dataset;

    if (d.lang) {
      state.lang = d.lang;
      storageSet(STORAGE_LANG, d.lang);
      readForm();
      renderAll();
      return;
    }
    if (d.bookService) return startBooking({ service: d.bookService });
    if (d.bookBarber) return startBooking({ barber: d.bookBarber });
    if (d.step) return goTo(+d.step);

    if (d.pickService) {
      if (state.service !== d.pickService) state.time = null;
      state.service = d.pickService;
      return goTo(state.barber ? 2 : 1);
    }
    if (d.pickBarber) {
      if (state.barber !== d.pickBarber) state.time = null;
      state.barber = d.pickBarber;
      return goTo(2);
    }
    if (d.pickDay) {
      state.date = d.pickDay;
      state.time = null;
      renderBooking();
      return;
    }
    if (d.pickTime) {
      state.time = +d.pickTime;
      renderBooking();
      $('#nextBtn').focus();
      return;
    }
    if (d.ics) return downloadIcs(d.ics);
    if (d.again !== undefined) return resetBooking();
    if (d.cancel) {
      storageSet(STORAGE_BOOKINGS, bookings().filter(b => b.code !== d.cancel));
      if (state.done && state.done.code === d.cancel) resetBooking();
      renderBooking();
      toast(t('booking.cancelled', { code: d.cancel }));
      return;
    }
    if (target.closest('#nav') && document.body.classList.contains('nav-open')) toggleNav(false);
  });

  $('#backBtn').addEventListener('click', () => {
    readForm();
    goTo(Math.max(0, state.step - 1));
  });

  $('#nextBtn').addEventListener('click', () => {
    if (state.step === 3) return confirmBooking();
    if (stepReady(state.step)) goTo(state.step + 1);
  });

  $('#panel').addEventListener('input', () => readForm());
  $('#panel').addEventListener('submit', event => {
    event.preventDefault();
    confirmBooking();
  });

  $('#burger').addEventListener('click', () => toggleNav());
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && document.body.classList.contains('nav-open')) toggleNav(false);
  });

  const topbar = $('#topbar');
  const onScroll = () => topbar.classList.toggle('is-scrolled', window.scrollY > 24);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  const dock = $('#dock');
  if ('IntersectionObserver' in window) {
    const hide = new Set();
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => (entry.isIntersecting ? hide.add(entry.target.id) : hide.delete(entry.target.id)));
      dock.classList.toggle('is-hidden', hide.size > 0);
    }, { threshold: 0.15 });
    ['top', 'rezerwacja'].forEach(id => observer.observe(document.getElementById(id)));
  }

  setInterval(renderStatus, 60000);
}

function toggleNav(force) {
  const open = force ?? !document.body.classList.contains('nav-open');
  document.body.classList.toggle('nav-open', open);
  $('#burger').setAttribute('aria-expanded', String(open));
}

function init() {
  const saved = storageGet(STORAGE_LANG, null);
  const browser = (navigator.language || 'pl').slice(0, 2);
  state.lang = I18N[saved] ? saved : I18N[browser] ? browser : 'pl';
  bindEvents();
  renderAll();
  requestAnimationFrame(() => document.body.classList.add('is-ready'));
}

init();
