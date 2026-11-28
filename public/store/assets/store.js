// Keep a copy of the site on this device so it opens without a network (see /sw.js).
// When a new sw.js replaces an old one, the page on screen may be an old saved copy,
// so reload once to show the current version.
if ('serviceWorker' in navigator && location.protocol === 'https:') {
  const sw = navigator.serviceWorker;
  if (sw.controller) {
    let reloaded = false;
    sw.addEventListener('controllerchange', () => {
      if (reloaded) return;
      reloaded = true;
      location.reload();
    });
  }
  addEventListener('load', () => sw.register('/sw.js').catch(() => {}));
}

// Most visitors arrive from a phone (a link in a video). Each page says which platform its app is for
// (<body data-platform="windows|mac|android|all">), and the hints below fit the visitor's device.
(() => {
  const ua = navigator.userAgent;
  const hint = (navigator.userAgentData && navigator.userAgentData.platform) || '';
  const device =
    /Android/i.test(hint) || /Android/i.test(ua) ? 'android'
    : /iPhone|iPad|iPod/i.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1) ? 'ios'
    : /Windows/i.test(hint) || /Windows NT/i.test(ua) ? 'windows'
    : /macOS/i.test(hint) || /Macintosh|Mac OS X/.test(ua) ? 'mac'
    : 'desktop';
  const phone = device === 'android' || device === 'ios';
  const page = document.body.dataset.platform || 'all';
  const url = location.href.split('#')[0].split('?')[0];

  const bar = document.querySelector('.phone');
  const showBar = (message, label, action) => {
    if (!bar) return;
    bar.querySelector('p').textContent = message;
    const btn = bar.querySelector('button');
    if (label) { btn.textContent = label; btn.onclick = () => action(btn); } else btn.remove();
    bar.classList.add('show');
  };
  const share = async (btn) => {
    try {
      if (navigator.share) await navigator.share({ title: document.title, url });
      else { await navigator.clipboard.writeText(url); btn.textContent = 'Link copied'; }
    } catch { /* the visitor closed the share sheet */ }
  };
  const shareLabel = navigator.share ? 'Send link to my PC' : 'Copy link';
  const shareMacLabel = navigator.share ? 'Send link to my Mac' : 'Copy link';

  if (page === 'windows' && device !== 'windows') {
    if (phone) showBar('You are on a phone. This app installs on a Windows PC, so send this page to your computer and download it there.', shareLabel, share);
    else showBar('This app is for Windows 10 and Windows 11 PCs.');
  }

  if (page === 'mac' && device !== 'mac') {
    if (phone) showBar('You are on a phone. This app installs on a Mac, so send this page to your Mac and download it there.', shareMacLabel, share);
    else showBar('This app is for Macs with an Apple chip (M1 or newer).');
  }

  if (page === 'android') {
    const started = document.getElementById('started');
    const get = document.getElementById('get');
    if (device === 'android') {
      if (get && started) get.addEventListener('click', () => { started.hidden = false; });
      // Opened with ?get=1 (a "download" link in a video or message): start the download right away.
      if (get && /[?&]get=1\b/.test(location.search)) {
        if (started) started.hidden = false;
        setTimeout(() => { location.href = get.href; }, 600);
      }
    } else if (device === 'ios') {
      // A page can offer its own iPhone route: <body data-ios-note="…" data-ios-url="…">.
      const { iosNote, iosUrl } = document.body.dataset;
      if (iosUrl) showBar('This download is for Android phones. ' + (iosNote || ''), 'iPhone setup', () => { location.href = iosUrl; });
      else showBar('This download is for Android phones. ' + (iosNote || "There's no iPhone version yet."));
    } else {
      const onPc = document.getElementById('on-pc');
      if (onPc) {
        onPc.hidden = false;
        const copy = document.getElementById('copy-link');
        if (copy) copy.onclick = async () => {
          try { await navigator.clipboard.writeText(url); copy.textContent = 'Link copied'; } catch { /* no clipboard access */ }
        };
      }
    }
  }

  if (page === 'all' && phone) {
    showBar(
      device === 'android'
        ? 'Android apps install right here on your phone. Windows and Mac apps install on a computer: send this page to it for those.'
        : 'Windows and Mac apps install on a computer: send this page to it for those.',
      shareLabel, share);
  }

  // Home page: All / Windows / Mac / Android filter.
  const filters = document.querySelector('.filters');
  if (filters) {
    const cards = Array.from(document.querySelectorAll('.grid .card'));
    filters.addEventListener('click', (event) => {
      const btn = event.target.closest('button');
      if (!btn) return;
      filters.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      const want = btn.dataset.filter;
      cards.forEach((card) => { card.hidden = want !== 'all' && card.dataset.platform !== want; });
    });
  }
})();
