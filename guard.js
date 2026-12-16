document.documentElement.dataset.theme = localStorage.getItem('hkTheme') || 'light';
// Login first. This is a demo gate, not real security.
(function () {
  if (localStorage.getItem('hkSession') || sessionStorage.getItem('hkSession')) return;
  if (document.currentScript.dataset.page === 'login') document.documentElement.classList.add('locked');
  else location.replace('login.html');
})();
