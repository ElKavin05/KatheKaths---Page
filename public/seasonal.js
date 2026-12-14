'use strict';
(() => {
  const banner = document.querySelector('.holiday-offer');
  const countdown = banner.querySelector('.holiday-countdown');
  const deadline = Date.parse(banner.dataset.deadline);
  let timer;
  function updateCountdown() {
    clearTimeout(timer);
    if (!Number.isFinite(deadline)) {
      countdown.hidden = true;
      banner.querySelector('.holiday-date').textContent = 'Consulta disponibilidad por WhatsApp.';
      return;
    }
    const remaining = Math.max(0,Math.ceil((deadline-Date.now())/1000));
    const values = {days:Math.floor(remaining/86400),hours:Math.floor(remaining%86400/3600),minutes:Math.floor(remaining%3600/60),seconds:remaining%60};
    for (const [unit,value] of Object.entries(values)) {
      const output = countdown.querySelector(`[data-unit="${unit}"]`);
      const text = String(value).padStart(2,'0');
      if (output.textContent !== text) output.textContent = text;
    }
    countdown.hidden = false;
    if (!remaining) {
      banner.classList.add('is-expired');
      banner.querySelector('.holiday-title').textContent = 'La campaña de fin de año ha finalizado';
      banner.querySelector('.holiday-stock').hidden = true;
      countdown.hidden = true;
      banner.querySelector('.holiday-date').textContent = 'Consulta las opciones disponibles por WhatsApp.';
      return;
    }
    if (!document.hidden) timer = setTimeout(updateCountdown,1000);
  }
  const snowfall = document.querySelector('.snowfall');
  const fragment = document.createDocumentFragment();
  for (let i=0;i<30;i++) {
    const flake = document.createElement('span');
    flake.className = `snow-flake${i%7===0 ? ' snow-symbol' : ''}`;
    if (i%7===0) flake.textContent = '❄';
    flake.style.setProperty('--left',`${(i*37+11)%100}%`);
    flake.style.setProperty('--size',`${3+(i*3)%5}px`);
    flake.style.setProperty('--fall',`${11+(i*7)%12}s`);
    flake.style.setProperty('--delay',`-${(i*13)%23}s`);
    flake.style.setProperty('--drift',`${(i*31)%100-50}px`);
    fragment.append(flake);
  }
  snowfall.append(fragment);
  document.addEventListener('visibilitychange',() => {
    document.documentElement.classList.toggle('page-is-hidden',document.hidden);
    if (document.hidden) clearTimeout(timer); else updateCountdown();
  });
  updateCountdown();
})();
