// Keep a copy of the site on this device so the next visit opens instantly (see /sw.js).
if ('serviceWorker' in navigator && location.protocol === 'https:') {
  addEventListener('load', () => navigator.serviceWorker.register('/sw.js').catch(() => {}));
}

// Most visitors arrive from a phone (a link in a video). The apps install on a Windows PC, so say so
// and offer to send the link to the PC. Nothing is shown on Windows.
(() => {
  const ua = navigator.userAgent;
  const platform = (navigator.userAgentData && navigator.userAgentData.platform) || '';
  const windows = /Windows/i.test(platform) || /Windows NT/i.test(ua);
  if (windows) return;
  const phone = /Android|iPhone|iPad|iPod|Mobile/i.test(ua);
  const bar = document.querySelector('.phone');
  if (!bar) return;
  const text = bar.querySelector('p');
  const btn = bar.querySelector('button');
  text.textContent = phone
    ? 'You are on a phone. These apps install on a Windows PC, so send this page to your computer and download it there.'
    : 'These apps are for Windows 10 and Windows 11 PCs.';
  if (!phone) btn.remove();
  const url = location.href.split('#')[0];
  btn.textContent = navigator.share ? 'Send link to my PC' : 'Copy link';
  btn.onclick = async () => {
    try {
      if (navigator.share) await navigator.share({ title: document.title, url });
      else { await navigator.clipboard.writeText(url); btn.textContent = 'Link copied'; }
    } catch { /* the visitor closed the share sheet */ }
  };
  bar.classList.add('show');
})();
