/* Rebuild the static, accessible explanation from the canonical box options. */
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const root=path.resolve(__dirname,'..');
const options=vm.runInNewContext(fs.readFileSync(path.join(root,'public/box-options.js'),'utf8')+';boxOptions');
const guides=[['Potter Box','potter'],['Beauty Box','beauty'],['Anime Box','anime'],['Letter Box','letter']];
const escape=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const cards=guides.map(([name,slug])=>`<figure class="bubble-guide" data-guide="${slug}">
  <a class="bubble-art" href="assets/dinamica/${slug}-box.png" data-title="${name} · Guía de burbujas" aria-label="Ampliar la guía de ${name}"><img src="assets/dinamica/${slug}-box.png" alt="Guía ilustrada de ${name}: burbujas sorpresa, opciones y Golden incluidos. Resumen accesible debajo." width="1122" height="1402" loading="lazy" decoding="async"><span class="bubble-expand" aria-hidden="true">Ampliar guía ↗</span></a>
  <figcaption><h3>${name}</h3><details class="bubble-options"><summary>Ver opciones en texto</summary><ul>${options[name].filter(o=>o.bubbles).map(o=>`<li><span>${escape(o.label)}</span><strong>$${(o.priceCents/100).toFixed(2)}</strong></li>`).join('')}</ul></details><a class="box-shortcut" data-box="${name}" href="#elige">Elegir ${name} <span aria-hidden="true">↗</span></a></figcaption>
</figure>`).join('\n');
const section=`<!-- bubble-guide:start -->
<section class="section bubble-section" id="burbujas" aria-labelledby="bubble-heading" hidden>
  <div class="section-heading"><div><p class="eyebrow">LA DINÁMICA DE TU SORPRESA</p><h2 id="bubble-heading">Una burbuja.<br><em>La sorpresa está dentro.</em></h2></div><p>No eliges productos concretos: eliges burbujas sorpresa. Cada una puede esconder uno o más productos. Y un comodín puede hacer que la sorpresa siga creciendo.</p></div>
  <div class="bubble-explanation">
    <article><span class="step-number">01</span><h3>Elige tus burbujas.</h3><p>Cada Box tiene sus opciones de 10, 15 o 20 burbujas. Potter Box tiene opciones de 10 y 15. Elige la que más te guste.</p></article>
    <article><span class="step-number">02</span><h3>Descubre lo que esconden.</h3><p>Cada burbuja determina una sorpresa y puede esconder uno o más productos de la temática de tu caja.</p></article>
    <article><span class="step-number">03</span><h3>¿Y si sale un comodín?</h3><p>Puede sumar 1 o 2 burbujas sorpresa a la dinámica. Por eso podrías recibir más productos de los que imaginabas.</p></article>
  </div>
  <div class="golden-explainer"><span aria-hidden="true">✦</span><p><strong>Golden y comodín son distintos.</strong> Los Golden son productos premium que ya vienen incluidos cuando tu opción los indica. Los comodines pueden añadir burbujas durante la dinámica.</p></div>
  <div class="bubble-gallery">${cards}</div>
  <p class="bubble-note">Los productos exactos son sorpresa. Las burbujas extra y los productos adicionales dependen de lo que salga en la dinámica; los Golden indicados en cada opción están incluidos. Las imágenes explican la dinámica y no representan productos concretos. Precios de referencia; disponibilidad, personalización y entrega se confirman por WhatsApp.</p>
</section>
<!-- bubble-guide:end -->`;
const file=path.join(root,'public/index.html');let html=fs.readFileSync(file,'utf8');
if(html.includes('<!-- bubble-guide:start -->')) html=html.replace(/<!-- bubble-guide:start -->[\s\S]*?<!-- bubble-guide:end -->/,section);
else html=html.replace('<section class="chooser section" id="elige">',section+'<section class="chooser section" id="elige">');
fs.writeFileSync(file,html);
console.log(JSON.stringify({guides:guides.length,source:'public/box-options.js',section:'#burbujas'}));
