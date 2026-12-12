(() => {
  const current = Number(document.documentElement.dataset.edition);
  let checking = false, next = 0, last = 0;

  function apply() {
    if (next <= current || document.hidden || !navigator.onLine ||
        document.querySelector('#overlay:not([hidden]), iframe, :focus:is(input,textarea)') ||
        [...document.querySelectorAll('video,audio')].some(media => !media.paused)) return;
    const url = new URL(location.href);
    if (Number(url.searchParams.get('edition')) >= next) return;
    url.searchParams.set('edition', next);
    location.replace(url.href);
  }

  async function check() {
    if (next > current) return apply();
    if (checking || document.hidden || !navigator.onLine || Date.now() - last < 30000) return;
    checking = true;
    last = Date.now();
    try {
      const response = await fetch('./index.html?check=' + Math.floor(last / 60000), {cache:'no-store'});
      if (!response.ok) return;
      const match = (await response.text()).match(/<html[^>]* data-edition="(\d{12})"/);
      if (match) next = Number(match[1]);
      apply();
    } catch {
      // Keep the loaded page usable if the network is unavailable.
    } finally {
      checking = false;
    }
  }
  addEventListener('pageshow', check);
  addEventListener('online', check);
  document.addEventListener('visibilitychange', check);
  document.addEventListener('ended', apply, true);
  setInterval(check, 300000);
})();
