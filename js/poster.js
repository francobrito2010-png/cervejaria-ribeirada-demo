/* Desenha a carta A4 a partir de data.js. Língua: menu-poster.html?lang=pt|en|es */
(function () {
  "use strict";
  const S = window.SITE || {};
  const lang = (new URLSearchParams(location.search).get("lang") || "pt").slice(0, 2);
  const L = (v) => (v && typeof v === "object" && !Array.isArray(v)) ? (v[lang] || v.pt || "") : (v ?? "");
  const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const T = {
    pt: { title: "Menu", sub: "Do viveiro para a mesa · Odivelas · Desde 2001", special: "Sugestão da Casa",
      contact: "Reservas & Takeaway · 21 934 5551 · Encerrado à quarta", note: "Proposta — preços indicativos a confirmar. Informe-nos de alergias ou intolerâncias." },
    en: { title: "Menu", sub: "From our tank to your table · Odivelas · Since 2001", special: "House Suggestion",
      contact: "Bookings & Takeaway · +351 21 934 5551 · Closed on Wednesdays", note: "Proposal — indicative prices to be confirmed. Please tell us about allergies or intolerances." },
    es: { title: "Menú", sub: "Del vivero a la mesa · Odivelas · Desde 2001", special: "Sugerencia de la Casa",
      contact: "Reservas y Takeaway · +351 21 934 5551 · Cerrado los miércoles", note: "Propuesta — precios orientativos a confirmar. Avísenos de alergias o intolerancias." }
  }[lang] || {};
  document.documentElement.lang = lang === "pt" ? "pt-PT" : lang;
  document.getElementById("pTitle").textContent = T.title;
  document.getElementById("pSub").textContent = T.sub;
  const D = S.domingo;
  document.getElementById("pBand").innerHTML = D ? `${esc(L(D.t))} &nbsp;·&nbsp; <em>${esc(L(D.d))}</em>` : "";
  const sec = (c) => `<section class="sec"><h2>${esc(L(c.cat))}</h2>${c.nota ? `<p class="nota">${esc(L(c.nota))}</p>` : ""}${
    c.itens.map(([n, p, d]) => `<div class="it"><span class="w"><span class="n">${esc(n)}</span>${d ? `<small>${esc(L(d))}</small>` : ""}</span><span class="d"></span><span class="p">${esc(p)}</span></div>`).join("")}</section>`;
  const C = S.carta || [];
  const byId = (id) => C.find((c) => c.id === id);
  document.getElementById("colL").innerHTML = ["viveiro", "petiscos", "doces"].map(byId).filter(Boolean).map(sec).join("");
  document.getElementById("colR").innerHTML = ["mar", "terra", "adega"].map(byId).filter(Boolean).map(sec).join("");
  const E = S.especial;
  document.getElementById("pSpecial").innerHTML = E ? `<p class="k">${esc(T.special)}</p><p class="t">${esc(L(E.t))}</p><p class="x">${esc(L(E.d))}</p><p class="pr">${esc(L(E.p))}</p>` : "";
  document.getElementById("pContact").textContent = T.contact;
  document.getElementById("pNote").textContent = T.note;
})();
