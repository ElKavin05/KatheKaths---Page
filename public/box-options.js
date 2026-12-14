// Prices in USD cents. Golden is the number of additional premium products.
// Options confirmed by Kevin, 2026-12-14: quantities are surprise bubbles.
const boxOptions = {
  'Beauty Box': [
    {label: '10 burbujas sorpresa', bubbles: 10, priceCents: 1999},
    {label: '15 burbujas sorpresa + 1 Golden', bubbles: 15, priceCents: 2999, golden: 1},
    {label: '20 burbujas sorpresa + 2 Golden', bubbles: 20, priceCents: 3999, golden: 2},
    {label: 'Más opciones', priceCents: null},
  ],
  'Letter Box': [
    {label: '10 burbujas sorpresa', bubbles: 10, priceCents: 1999},
    {label: '15 burbujas sorpresa + 1 Golden', bubbles: 15, priceCents: 2999, golden: 1},
    {label: '20 burbujas sorpresa + 2 Golden', bubbles: 20, priceCents: 3999, golden: 2},
    {label: 'Más opciones', priceCents: null},
  ],
  'Anime Box': [
    {label: '10 burbujas sorpresa', bubbles: 10, priceCents: 2499},
    {label: '15 burbujas sorpresa + 1 Golden', bubbles: 15, priceCents: 3499, golden: 1},
    {label: '20 burbujas sorpresa + 1 Golden', bubbles: 20, priceCents: 4499, golden: 1},
    {label: 'Más opciones', priceCents: null},
  ],
  'Potter Box': [
    {label: '10 burbujas sorpresa', bubbles: 10, priceCents: 2499},
    {label: '10 burbujas sorpresa + 1 Golden', bubbles: 10, priceCents: 3499, golden: 1},
    {label: '15 burbujas sorpresa + 1 Golden', bubbles: 15, priceCents: 4499, golden: 1},
  ],
  'Cajas mixtas': [
    {label: '10 productos', priceCents: null},
    {label: '15 productos', priceCents: null},
    {label: '20 productos', priceCents: null},
    {label: 'Más opciones', priceCents: null},
  ],
};
