/* Desenha as folhas A4 a partir de data.js.
   menu-poster.html?sheet=dia|carta&lang=pt|en|es
   - dia   → "Pratos do Dia" (dados reais do cliente)
   - carta → "Marisco & Petiscos" (viveiro, petiscos, doces, adega) */
(function () {
  "use strict";
  const S = window.SITE || {};
  const q = new URLSearchParams(location.search);
  const lang = (q.get("lang") || "pt").slice(0, 2);
  const sheet = q.get("sheet") === "carta" ? "carta" : "dia";
  const L = (v) => (v && typeof v === "object" && !Array.isArray(v)) ? (v[lang] || v.pt || "") : (v ?? "");
  const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const T = {
    pt: { dia: "Pratos do Dia", carta: "Marisco & Petiscos", sub: "Do viveiro para a mesa · Odivelas · Desde 2001", special: "Sugestão da Casa",
      soup: "Sopa do Dia", dishes: "Pratos", p1: "1 pess.", p2: "2 pess.",
      contact: "Reservas & Takeaway · 21 934 5551 · Encerrado à quarta",
      noteDia: "Informe-nos de alergias ou intolerâncias. IVA incluído.", noteCarta: "Proposta — preços indicativos a confirmar. Informe-nos de alergias ou intolerâncias." },
    en: { dia: "Dishes of the Day", carta: "Seafood & Small Plates", sub: "From our tank to your table · Odivelas · Since 2001", special: "House Suggestion",
      soup: "Soup of the Day", dishes: "Dishes", p1: "1 pers.", p2: "2 pers.",
      contact: "Bookings & Takeaway · +351 21 934 5551 · Closed on Wednesdays",
      noteDia: "Please tell us about allergies or intolerances. VAT included.", noteCarta: "Proposal — indicative prices to be confirmed. Please tell us about allergies or intolerances." },
    es: { dia: "Platos del Día", carta: "Marisco y Tapas", sub: "Del vivero a la mesa · Odivelas · Desde 2001", special: "Sugerencia de la Casa",
      soup: "Sopa del Día", dishes: "Platos", p1: "1 pers.", p2: "2 pers.",
      contact: "Reservas y Takeaway · +351 21 934 5551 · Cerrado los miércoles",
      noteDia: "Avísenos de alergias o intolerancias. IVA incluido.", noteCarta: "Propuesta — precios orientativos a confirmar. Avísenos de alergias o intolerancias." }
  }[lang] || {};
  const $ = (id) => document.getElementById(id);
  document.documentElement.lang = lang === "pt" ? "pt-PT" : lang;
  document.body.classList.add("is-" + sheet);
  $("pTitle").textContent = sheet === "dia" ? T.dia : T.carta;
  $("pSub").textContent = T.sub;
  const D = S.domingo;
  $("pBand").innerHTML = D ? `${esc(L(D.t))} &nbsp;·&nbsp; <em>${esc(L(D.d))}</em>` : "";
  $("pContact").textContent = T.contact;

  if (sheet === "dia") {
    const P = S.pratosDia || { sopas: [], pratos: [] };
    $("dia").innerHTML = `
      <section class="sec"><h2>${esc(T.soup)}</h2>
        ${P.sopas.map(([n, p]) => `<div class="it"><span class="n">${esc(n)}</span><span class="d"></span><span class="p">${esc(p)}</span></div>`).join("")}
      </section>
      <section class="sec"><h2>${esc(T.dishes)}</h2>
        <div class="tbl-head"><span></span><span>${esc(T.p1)}</span><span>${esc(T.p2)}</span></div>
        ${P.pratos.map(([n, a, b]) => `<div class="row"><span class="n">${esc(n)}</span><span class="d"></span><span class="p">${esc(a)}</span><span class="p p2">${b ? esc(b) : "—"}</span></div>`).join("")}
      </section>`;
    $("pNote").textContent = T.noteDia;
    $("cols").remove(); $("pSpecial").remove();
  } else {
    const sec = (c) => `<section class="sec"><h2>${esc(L(c.cat))}</h2>${c.nota ? `<p class="nota">${esc(L(c.nota))}</p>` : ""}${
      c.itens.map(([n, p, d]) => `<div class="it"><span class="w"><span class="n">${esc(n)}</span>${d ? `<small>${esc(L(d))}</small>` : ""}</span><span class="d"></span><span class="p">${esc(p)}</span></div>`).join("")}</section>`;
    const C = S.carta || [];
    const byId = (id) => C.find((c) => c.id === id);
    $("colL").innerHTML = ["viveiro", "petiscos"].map(byId).filter(Boolean).map(sec).join("");
    $("colR").innerHTML = ["doces", "adega"].map(byId).filter(Boolean).map(sec).join("");
    const E = S.especial;
    $("pSpecial").innerHTML = E ? `<p class="k">${esc(T.special)}</p><p class="t">${esc(L(E.t))}</p><p class="x">${esc(L(E.d))}</p><p class="pr">${esc(L(E.p))}</p>` : "";
    $("pNote").textContent = T.noteCarta;
    $("dia").remove();
  }
})();
