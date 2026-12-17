'use strict';
(() => {
  const script = document.currentScript;
  const websiteId = script.dataset.websiteId;
  if (!websiteId || location.hostname !== 'raidelross.github.io' ||
      navigator.doNotTrack === '1' || navigator.globalPrivacyControl) return;

  // Send only canonical paths, never search terms, parameters or personal identifiers.
  const canonical = document.querySelector('link[rel="canonical"]');
  const pending = [];
  let ready = false, failed = false, path = '', referrer = '';
  try { referrer = new URL(document.referrer).origin; } catch {}
  function send(name, data) {
    if (failed) return;
    const payload = { url: path, title: document.title, referrer };
    if (name) Object.assign(payload, { name, data: { ...data, locale: document.documentElement.lang } });
    if (!ready) {
      if (pending.length < 25) pending.push(payload);
      return;
    }
    deliver(payload);
  }
  function deliver(payload) {
    try {
      Promise.resolve(window.umami.track(props => ({
        ...props, ...payload
      }))).catch(() => {});
    } catch { /* Analytics must never interrupt the portfolio. */ }
  }
  function pageview() {
    const next = new URL(canonical.href).pathname;
    if (next === path) return;
    if (path) referrer = location.origin + path;
    path = next;
    send();
  }
  new MutationObserver(pageview).observe(canonical, { attributes: true, attributeFilter: ['href'] });
  // Wait for the initial language preference and legacy hash routes to resolve.
  document.addEventListener('DOMContentLoaded', pageview, { once: true });
  document.addEventListener('click', event => {
    const a = event.target.closest('a');
    if (!a || !event.isTrusted) return;
    if (a.hostname === 'www.linkedin.com') {
      send('linkedin_click', { source: a.closest('dialog') ? 'profile' : 'contact' });
    } else if (a.dataset.lang && a.dataset.lang !== document.documentElement.lang) {
      send('language_switch', { to: a.dataset.lang });
    } else if (a.hasAttribute('data-detail')) {
      const project = pathId(a.pathname);
      if (!project || project === 'perfil') return;
      const source = a.closest('#mosaic') ? 'lab' : a.closest('#job') ? 'experience' :
        a.closest('#grid') ? 'catalog' : 'hero';
      send('project_open', { project, source });
    }
  }, true);

  // The dialog can autoplay on direct visits. Measure that separately from a click.
  const plays = new WeakMap();
  function record(event) {
    const video = event.target;
    if (!(video instanceof HTMLVideoElement) || !video.closest('dialog[open]') ||
        !video.currentSrc || document.hidden) return;
    const clip = new URL(video.currentSrc).pathname.split('/').pop().replace(/\.mp4$/, '');
    let state = plays.get(video);
    if (!state || state.clip !== clip) {
      if (event.type !== 'playing') return;
      state = { clip, next: 25 };
      plays.set(video, state);
      send('detail_video_start', { clip });
    }
    if (!Number.isFinite(video.duration) || !video.duration) return;
    let watched = 0;
    const played = video.played;
    for (let i = 0; i < played.length; i++) watched += played.end(i) - played.start(i);
    const percent = 100 * watched / video.duration;
    while (state.next <= 100 && percent >= (state.next === 100 ? 99.5 : state.next)) {
      send('detail_video_progress', { clip, percent: state.next });
      state.next += 25;
    }
  }
  for (const type of ['playing','timeupdate','ended']) document.addEventListener(type, record, true);
  const tracker = document.createElement('script');
  tracker.async = true;
  tracker.src = script.dataset.tracker;
  tracker.referrerPolicy = 'no-referrer';
  Object.assign(tracker.dataset, { websiteId, autoTrack: 'false', excludeSearch: 'true', excludeHash: 'true' });
  tracker.onload = () => {
    ready = true;
    for (const item of pending.splice(0)) deliver(item);
  };
  tracker.onerror = () => { failed = true; pending.length = 0; };
  document.head.append(tracker);
})();
