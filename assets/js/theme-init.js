(function () {
  const root = document.documentElement;
  try {
    if (localStorage.getItem('inikas-theme') === 'light') root.dataset.theme = 'light';
    if (localStorage.getItem('inikas-motion') === 'off') root.dataset.motion = 'off';
  } catch (_) {
    // Keep the default dark theme when storage is blocked.
  }
})();
