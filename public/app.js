const form = document.querySelector('#box-form');
const summary = document.querySelector('#summary-text');
const sizeHint = document.querySelector('#size-hint');
const price = document.querySelector('#price-text');
const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
const panels = Array.from(form.querySelectorAll('[data-order-step]'));
const stepNavigation = form.querySelector('.order-steps');
const stepButtons = Array.from(stepNavigation.querySelectorAll('button'));
const stepStatus = form.querySelector('#order-status');
const orderActions = form.querySelector('.order-actions');
const previousStep = form.querySelector('[data-order-back]');
const nextStep = form.querySelector('[data-order-next]');
const submitOrder = form.querySelector('[type="submit"]');
const sendHint = form.querySelector('.send-hint');
const sizeChoices = form.querySelector('.sizes');
const currency = new Intl.NumberFormat('es-PA', {style:'currency', currency:'USD', currencyDisplay:'narrowSymbol'});
const escapeHTML = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let currentStep = 0;
let renderedBox;
let advanceTimer;
let panelAnimation;
let arrowNavigation = false;

function moneyMarkup(cents) {
  const [whole, decimal] = (cents / 100).toFixed(2).split('.');
  return `<span class="money" aria-label="${escapeHTML(currency.format(cents / 100))}"><span aria-hidden="true"><span class="money-symbol">$</span><span class="money-whole">${whole}</span><span class="money-cents">.${decimal}</span></span></span>`;
}

function selection() {
  const data = new FormData(form);
  return {
    box: data.get('box'),
    size: data.get('size'),
    idea: (data.get('idea') || '').toString().trim(),
  };
}

function update() {
  const boxType = form.elements.box.value;
  if (renderedBox !== boxType) {
    const oldSize = form.elements.size.value;
    const options = boxOptions[boxType] || [{label:'10 productos',priceCents:null},{label:'15 productos',priceCents:null}];
    sizeChoices.innerHTML = options.map(option => `<label class="${option.golden ? 'golden-choice' : ''}"><input type="radio" name="size" value="${escapeHTML(option.label)}" required${option.label === oldSize ? ' checked' : ''}><span>${option.golden ? `<small class="golden-label">✦ Golden · ${option.golden > 1 ? 'productos premium' : 'producto premium'}</small>` : ''}<strong class="option-title">${escapeHTML(option.label)}</strong>${option.golden ? `<small>Incluye ${option.golden} producto${option.golden > 1 ? 's' : ''} premium adicional${option.golden > 1 ? 'es' : ''}.</small>` : '<small>Selección de productos de la caja.</small>'}<span class="option-price">${option.priceCents === null ? '<small>Consultar precio</small>' : moneyMarkup(option.priceCents)}</span></span></label>`).join('');
    renderedBox = boxType;
  }
  const hint = boxOptions[boxType]?.some(option => option.bubbles)
    ? 'Elige cuántas burbujas sorpresa quieres abrir. Los Golden indicados ya están incluidos; los comodines pueden sumar burbujas.'
      : boxType ? `Para ${boxType}, elige 10, 15 o 20 productos. También puedes consultar más opciones.` : 'Elige un tipo de caja para ver sus opciones.';
  if (sizeHint.textContent !== hint) sizeHint.textContent = hint;
  const { box, size } = selection();
  summary.textContent = [box, size].filter(Boolean).join(' · ') || 'Selecciona una caja y cantidad';
  const option = boxOptions[box]?.find(option => option.label === size);
  const priceKey = `${box}:${size}:${option?.priceCents}`;
  if (price.dataset.selection !== priceKey) {
    price.innerHTML = option?.priceCents != null
      ? `<span class="summary-price-label">Precio de referencia</span>${moneyMarkup(option.priceCents)}`
      : '<span class="summary-price-note">El precio y disponibilidad se confirman al consultar.</span>';
    price.dataset.selection = priceKey;
    const amount = price.querySelector('.money');
    if (amount && !motionPreference.matches && amount.animate) amount.animate([{opacity:.5,transform:'translateY(5px)'},{opacity:1,transform:'translateY(0)'}],{duration:260,easing:'cubic-bezier(.22,1,.36,1)'});
  }
  stepButtons.forEach((button,index) => {
    button.disabled = index === 1 ? !box : index === 2 ? !box || !size : false;
    button.setAttribute('aria-current', index === currentStep ? 'step' : 'false');
  });
  nextStep.disabled = currentStep === 0 ? !box : !size;
}

function showStep(index, {focus = true} = {}) {
  clearTimeout(advanceTimer);
  if (index > 0 && !selection().box) index = 0;
  if (index > 1 && !selection().size) index = 1;
  currentStep = index;
  panelAnimation?.cancel();
  panels.forEach((panel,i) => { panel.hidden = i !== index; });
  previousStep.hidden = index === 0;
  nextStep.hidden = index === 2;
  submitOrder.hidden = index !== 2;
  sendHint.hidden = index !== 2;
  update();
  const panel = panels[index];
  stepStatus.textContent = `Paso ${index+1} de 3: ${panel.querySelector('legend').textContent.replace(/^\s*0\d\s*/, '').trim()}`;
  if (focus) {
    panel.querySelector('legend').focus({preventScroll:true});
    const top = form.getBoundingClientRect().top;
    if (top < 12 || top > 40) form.scrollIntoView({block:'start',behavior:motionPreference.matches ? 'instant' : 'smooth'});
    if (!motionPreference.matches && panel.animate) panelAnimation = panel.animate([{opacity:.4,transform:'translateY(12px)'},{opacity:1,transform:'translateY(0)'}],{duration:320,easing:'cubic-bezier(.22,1,.36,1)'});
  }
}

stepNavigation.hidden = false;
orderActions.hidden = false;
form.classList.add('is-guided');
update();
showStep(0,{focus:false});
form.addEventListener('change', update);
window.addEventListener('pageshow', update);
form.addEventListener('keydown', event => {
  arrowNavigation = event.key.startsWith('Arrow');
  if (event.key === 'Enter' && event.target.matches('input[type="radio"]')) {
    event.preventDefault();
    event.target.click();
  }
});
form.addEventListener('keyup', () => { arrowNavigation = false; });
form.addEventListener('click', event => {
  const radio = event.target.closest('input[type="radio"]');
  if (!radio || !radio.checked || arrowNavigation) return;
  update();
  clearTimeout(advanceTimer);
  const next = radio.name === 'box' ? 1 : 2;
  advanceTimer = setTimeout(() => { if (radio.checked) showStep(next); }, motionPreference.matches ? 0 : 160);
});
previousStep.addEventListener('click', () => showStep(currentStep-1));
nextStep.addEventListener('click', () => showStep(currentStep+1));
stepButtons.forEach((button,index) => button.addEventListener('click', () => showStep(index)));
form.addEventListener('invalid', event => {
  const index = panels.findIndex(panel => panel.contains(event.target));
  if (index >= 0 && index !== currentStep) {
    event.preventDefault();
    showStep(index);
    event.target.focus({preventScroll:true});
  }
}, true);

for (const link of document.querySelectorAll('[data-box]')) {
  link.addEventListener('click', (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const box = Array.from(form.elements.box).find((option) => option.value === link.dataset.box);
    if (!box) return;
    box.checked = true;
    update();
    event.preventDefault();
    if (location.hash !== '#elige') history.pushState(null,'','#elige');
    showStep(1);
  });
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!form.reportValidity()) return;
  const { box, size, idea } = selection();
  if (currentStep !== 2) { showStep(2); return; }
  const option = boxOptions[box]?.find(option => option.label === size);
  const lines = [
    'Hola, quisiera consultar sobre una caja de KatheKaths.',
    `Caja: ${box}`,
    size === 'Más opciones' ? 'Quisiera conocer más opciones para esta caja.' : `Opción: ${size}`,
  ];
  if (option?.golden) lines.push(`Incluye ${option.golden} producto${option.golden > 1 ? 's' : ''} Golden (premium) adicional${option.golden > 1 ? 'es' : ''}.`);
  if (option?.bubbles) lines.push(`Dinámica: ${option.bubbles} burbujas sorpresa. Cada burbuja puede esconder uno o más productos. Un comodín puede sumar 1 o 2 burbujas; los extras dependen del resultado de la dinámica.`);
  if (option?.priceCents != null) lines.push(`Precio de referencia: ${currency.format(option.priceCents / 100)}.`);
  else lines.push('Quisiera confirmar el precio de esta opción.');
  if (idea) lines.push(`Mi idea: ${idea}`);
  window.location.href = `https://wa.me/50766344468?text=${encodeURIComponent(lines.join('\n'))}`;
});

if ('IntersectionObserver' in window && !motionPreference.matches) {
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      observer.unobserve(entry.target);
      if (!motionPreference.matches && !entry.target.matches(':focus-within')) {
        entry.target.classList.add('arrive');
      }
    }
  }, { threshold: 0.12 });

  const sections = document.querySelectorAll(
    '.collection .section-heading, .feature-card, .box-list article, ' +
    '.chooser-heading, .personal-inner, .how > div:first-child, .steps article, ' +
    '.delivery-content h3, .delivery-card, .payments h2, .payment-card, .reviews-heading, .review-track, .closing h2',
  );
  for (const section of sections) {
    if (section.getBoundingClientRect().top >= window.innerHeight) observer.observe(section);
  }
}

const reviewTrack = document.querySelector('#review-track');
const reviewControls = document.querySelector('.review-controls');
const reviewCards = Array.from(reviewTrack.querySelectorAll('.review-card'));
const previousReview = reviewControls.querySelector('[data-review-step="-1"]');
const nextReview = reviewControls.querySelector('[data-review-step="1"]');

function updateReviewControls() {
  previousReview.disabled = reviewTrack.scrollLeft <= 1;
  nextReview.disabled = reviewTrack.scrollLeft + reviewTrack.clientWidth >= reviewTrack.scrollWidth - 1;
}

reviewControls.hidden = false;
updateReviewControls();
reviewTrack.addEventListener('scroll', updateReviewControls, { passive: true });
window.addEventListener('resize', updateReviewControls);
reviewControls.addEventListener('click', (event) => {
  const button = event.target.closest('[data-review-step]');
  if (!button) return;
  const stride = reviewCards[1].offsetLeft - reviewCards[0].offsetLeft;
  reviewTrack.scrollBy({
    left: stride * Number(button.dataset.reviewStep),
    behavior: motionPreference.matches ? 'instant' : 'smooth',
  });
});

const reviewDialog = document.querySelector('.review-dialog');
const fullReview = reviewDialog.querySelector('.review-full');
document.addEventListener('click', (event) => {
  const link = event.target.closest('.review-image,.bubble-art');
  if (!link || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  if (typeof reviewDialog.showModal !== 'function') return;

  event.preventDefault();
  reviewDialog.querySelector('#review-dialog-title').textContent = link.dataset.title || 'Comentario de Instagram';
  const thumbnail = link.querySelector('img');
  fullReview.alt = thumbnail.alt;
  fullReview.width = thumbnail.naturalWidth || Number(thumbnail.getAttribute('width')) || 1080;
  fullReview.height = thumbnail.naturalHeight || Number(thumbnail.getAttribute('height')) || 810;
  fullReview.src = link.href;
  reviewDialog.showModal();
});
