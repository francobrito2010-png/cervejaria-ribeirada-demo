/* Cervejaria da Ribeirada — lógica do site (v2). Lê window.SITE (data.js). Sem dependências. */
(function () {
  "use strict";
  const S = window.SITE || {};
  const $ = (q, el = document) => el.querySelector(q);
  const $$ = (q, el = document) => [...el.querySelectorAll(q)];
  const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  };

  /* ---------- Textos da interface (PT / EN / ES) ---------- */
  const UI = {
    pt: { skip: "Saltar para o conteúdo", book: "Reservar", bookTable: "Reservar Mesa", seeMenu: "Ver a Carta", seeWine: "Ver a Adega",
      nCarta: "A Carta", nCasa: "A Casa", nCriticas: "Críticas", nReservas: "Reservas", nContacto: "Contactos",
      heroK: "Marisqueira em Odivelas desde 2001", heroLead: "Marisco vivo do nosso viveiro, cozinha portuguesa e uma adega à altura.",
      s1T: "O melhor marisco de Odivelas, desde 2001", s1P: "Há mais de vinte anos que servimos a Ribeirada com marisco fresco, escolhido vivo no nosso viveiro, e a cozinha portuguesa que se come em casa. Uma casa de família, onde se vem celebrar, partilhar e voltar.",
      s2T: "Do viveiro para a mesa", s2P: "Lavagante azul, santola, sapateira e carabineiro: escolhe-se vivo, coze-se na hora e serve-se simples, como deve ser. Ao peso, ao preço do dia.",
      s3T: "Uma adega à altura do mar", s3P: "Garrafeira climatizada com vinhos portugueses escolhidos para acompanhar marisco, peixe e os pratos de tacho da casa. Peça a nossa sugestão.",
      h2: "Menu da Ribeirada", cartaSub: "Do viveiro para a mesa · Desde 2001", openMenu: "Abrir o Menu", zoomTip: "Aproxime com dois dedos · deslize para mudar de folha", tabDia: "Pratos do Dia", tabCarta: "Marisco & Petiscos", menuHint: "Pratos do dia e marisco, cada um numa só página. Aproxime com os dedos.", fav: "Mais pedido", vivo: "Vivo", special: "Sugestão da Casa",
      demoPrices: "Preços indicativos nesta proposta — a confirmar com a casa. Informe-nos de alergias ou intolerâncias.",
      reviews: "críticas Google", h7: "Reservas", p7: "Escolha o dia e a hora. Ao fim de semana a sala enche — reserve com antecedência.", orCall: "Ou ligue-nos:",
      fDate: "Dia", fTime: "Hora", fPeople: "Pessoas", fName: "Nome", fNote: "Observações (opcional)", fNotePh: "Aniversário, cadeira de bebé, alergias…", fSend: "Pedir Reserva",
      h8: "Perguntas Frequentes", h9: "Visite-nos", showMap: "Ver Mapa", mapNote: "O mapa é do Google e só carrega se aceitar.", directions: "Como Chegar",
      mascot: ["Bom apetite! 🦈", "Já viu os pratos do dia?", "Aos domingos há cozido!", "Reserve já a sua mesa 😉"], storT: "Histórias da Casa", storP: "Toque numa história e veja como é estar à mesa na Ribeirada.", storFollow: "Seguir no Instagram", rotaK: "Como chegar", rotaT: "Do Metro à mesa", rotaP: "A 17 minutos a pé do Metro de Odivelas (Linha Amarela).", ftC: "Contactos", ftV: "Visite-nos", ftR: "Reservas & Takeaway", ftTag: "Do viveiro para a mesa, em Odivelas, desde 2001.", ftH: "Horário", ftI: "Informação", ftS: "Redes", ftP: "Privacidade e cookies", ftCk: "Preferências de cookies",
      ckTxt: "Usamos apenas armazenamento essencial. O mapa do Google só carrega se aceitar.", ckNo: "Recusar", ckYes: "Aceitar",
      openNow: "Aberto agora · até às 23:30", closedToday: "Hoje encerrado · abrimos amanhã às 12:00", opensAt: "Abre hoje às 12:00", closedNow: "Fechado agora · abre às 12:00",
      close: "Fechar", errDate: "Escolha um dia.", errClosed: "À quarta-feira estamos encerrados. Escolha outro dia.", errName: "Diga-nos o seu nome.", errPast: "Escolha um dia a partir de hoje.",
      people: (n) => n + (n === 1 ? " pessoa" : " pessoas"), morePeople: "Mais de 12",
      doneT: "Pedido pronto", doneWa: "Enviar por WhatsApp", doneCall: "Ligar para confirmar", doneTxt: "Para confirmar a sua mesa, ligue-nos e diga:",
      doneDemo: "Com WhatsApp ligado ao site, este pedido chega já escrito ao telemóvel da casa.",
      msg: (d) => `Olá! Gostava de reservar mesa na Ribeirada.\nDia: ${d.date}\nHora: ${d.time}\nPessoas: ${d.people}\nNome: ${d.name}${d.note ? "\nObs.: " + d.note : ""}`,
      sumDate: "Dia", sumTime: "Hora", sumPeople: "Pessoas", sumName: "Nome" },
    en: { skip: "Skip to content", book: "Book", bookTable: "Book a Table", seeMenu: "See the Menu", seeWine: "See the Cellar",
      nCarta: "Menu", nCasa: "The House", nCriticas: "Reviews", nReservas: "Bookings", nContacto: "Contact",
      heroK: "Seafood restaurant in Odivelas since 2001", heroLead: "Live shellfish from our own tank, Portuguese cooking and a cellar to match.",
      s1T: "The finest seafood in Odivelas, since 2001", s1P: "For over twenty years we have served Ribeirada fresh shellfish, picked alive from our own tank, and the Portuguese food you'd eat at home. A family house to celebrate, share and come back to.",
      s2T: "From our tank to your table", s2P: "Blue lobster, spider crab, brown crab and scarlet prawn: picked alive, cooked to order and served simply, as it should be. By weight, at the day's price.",
      s3T: "A cellar worthy of the sea", s3P: "A climate-controlled cellar of Portuguese wines chosen to pair with shellfish, fish and our slow-cooked dishes. Ask for our suggestion.",
      h2: "Ribeirada Menu", cartaSub: "From our tank to your table · Since 2001", openMenu: "Open the Menu", zoomTip: "Pinch to zoom · swipe to change page", tabDia: "Dishes of the Day", tabCarta: "Seafood & Small Plates", menuHint: "Dishes of the day and seafood, each on one page. Pinch to zoom.", fav: "Most ordered", vivo: "Live", special: "House Suggestion",
      demoPrices: "Indicative prices in this proposal — to be confirmed. Please tell us about allergies or intolerances.",
      reviews: "Google reviews", h7: "Bookings", p7: "Pick a day and time. Weekends fill up — book ahead.", orCall: "Or call us:",
      fDate: "Day", fTime: "Time", fPeople: "Guests", fName: "Name", fNote: "Notes (optional)", fNotePh: "Birthday, high chair, allergies…", fSend: "Request Booking",
      h8: "FAQ", h9: "Visit Us", showMap: "Show Map", mapNote: "The map is by Google and only loads if you accept.", directions: "Directions",
      mascot: ["Enjoy your meal! 🦈", "Seen today's dishes?", "Cozido every Sunday!", "Book your table 😉"], storT: "Stories from the House", storP: "Tap a story and see what it feels like to eat at Ribeirada.", storFollow: "Follow on Instagram", rotaK: "Getting here", rotaT: "From the Metro to your table", rotaP: "A 17-minute walk from Odivelas Metro station (Yellow Line).", ftC: "Contact", ftV: "Visit Us", ftR: "Bookings & Takeaway", ftTag: "From our tank to your table, in Odivelas, since 2001.", ftH: "Opening Hours", ftI: "Information", ftS: "Social", ftP: "Privacy & cookies", ftCk: "Cookie preferences",
      ckTxt: "We only use essential storage. The Google map loads only if you accept.", ckNo: "Decline", ckYes: "Accept",
      openNow: "Open now · until 23:30", closedToday: "Closed today · we open tomorrow at 12:00", opensAt: "Opens today at 12:00", closedNow: "Closed now · opens at 12:00",
      close: "Close", errDate: "Pick a day.", errClosed: "We're closed on Wednesdays. Please pick another day.", errName: "Please tell us your name.", errPast: "Pick a day from today onwards.",
      people: (n) => n + (n === 1 ? " guest" : " guests"), morePeople: "More than 12",
      doneT: "Request ready", doneWa: "Send via WhatsApp", doneCall: "Call to confirm", doneTxt: "To confirm your table, call us and say:",
      doneDemo: "With WhatsApp connected, this request arrives pre-written on the restaurant's phone.",
      msg: (d) => `Hello! I'd like to book a table at Ribeirada.\nDay: ${d.date}\nTime: ${d.time}\nGuests: ${d.people}\nName: ${d.name}${d.note ? "\nNotes: " + d.note : ""}`,
      sumDate: "Day", sumTime: "Time", sumPeople: "Guests", sumName: "Name" },
    es: { skip: "Saltar al contenido", book: "Reservar", bookTable: "Reservar Mesa", seeMenu: "Ver la Carta", seeWine: "Ver la Bodega",
      nCarta: "La Carta", nCasa: "La Casa", nCriticas: "Reseñas", nReservas: "Reservas", nContacto: "Contacto",
      heroK: "Marisquería en Odivelas desde 2001", heroLead: "Marisco vivo de nuestro vivero, cocina portuguesa y una bodega a la altura.",
      s1T: "El mejor marisco de Odivelas, desde 2001", s1P: "Desde hace más de veinte años servimos en Ribeirada marisco fresco, elegido vivo en nuestro vivero, y la cocina portuguesa de casa. Una casa familiar para celebrar, compartir y volver.",
      s2T: "Del vivero a la mesa", s2P: "Bogavante azul, centollo, buey y carabinero: se elige vivo, se cuece al momento y se sirve sencillo, como debe ser. Al peso, al precio del día.",
      s3T: "Una bodega a la altura del mar", s3P: "Bodega climatizada con vinos portugueses elegidos para acompañar marisco, pescado y los guisos de la casa. Pida nuestra sugerencia.",
      h2: "Menú de la Ribeirada", cartaSub: "Del vivero a la mesa · Desde 2001", openMenu: "Abrir el Menú", zoomTip: "Acerque con dos dedos · deslice para cambiar de hoja", tabDia: "Platos del Día", tabCarta: "Marisco y Tapas", menuHint: "Platos del día y marisco, cada uno en una sola página. Acerque con los dedos.", fav: "El más pedido", vivo: "Vivo", special: "Sugerencia de la Casa",
      demoPrices: "Precios orientativos en esta propuesta — a confirmar. Avísenos de alergias o intolerancias.",
      reviews: "reseñas Google", h7: "Reservas", p7: "Elija día y hora. El fin de semana se llena — reserve con antelación.", orCall: "O llámenos:",
      fDate: "Día", fTime: "Hora", fPeople: "Personas", fName: "Nombre", fNote: "Observaciones (opcional)", fNotePh: "Cumpleaños, trona, alergias…", fSend: "Pedir Reserva",
      h8: "Preguntas Frecuentes", h9: "Visítenos", showMap: "Ver Mapa", mapNote: "El mapa es de Google y solo carga si acepta.", directions: "Cómo Llegar",
      mascot: ["¡Buen provecho! 🦈", "¿Ya viste los platos del día?", "¡Los domingos hay cozido!", "Reserva tu mesa 😉"], storT: "Historias de la Casa", storP: "Toque una historia y vea cómo es sentarse a la mesa en Ribeirada.", storFollow: "Seguir en Instagram", rotaK: "Cómo llegar", rotaT: "Del Metro a la mesa", rotaP: "A 17 minutos a pie del Metro de Odivelas (Línea Amarilla).", ftC: "Contacto", ftV: "Visítenos", ftR: "Reservas y Takeaway", ftTag: "Del vivero a la mesa, en Odivelas, desde 2001.", ftH: "Horario", ftI: "Información", ftS: "Redes", ftP: "Privacidad y cookies", ftCk: "Preferencias de cookies",
      ckTxt: "Solo usamos almacenamiento esencial. El mapa de Google solo carga si acepta.", ckNo: "Rechazar", ckYes: "Aceptar",
      openNow: "Abierto ahora · hasta las 23:30", closedToday: "Hoy cerrado · abrimos mañana a las 12:00", opensAt: "Abre hoy a las 12:00", closedNow: "Cerrado ahora · abre a las 12:00",
      close: "Cerrar", errDate: "Elija un día.", errClosed: "Los miércoles cerramos. Elija otro día.", errName: "Díganos su nombre.", errPast: "Elija un día a partir de hoy.",
      people: (n) => n + (n === 1 ? " persona" : " personas"), morePeople: "Más de 12",
      doneT: "Pedido listo", doneWa: "Enviar por WhatsApp", doneCall: "Llamar para confirmar", doneTxt: "Para confirmar su mesa, llámenos y diga:",
      doneDemo: "Con WhatsApp conectado, este pedido llega ya escrito al móvil del restaurante.",
      msg: (d) => `¡Hola! Quisiera reservar mesa en Ribeirada.\nDía: ${d.date}\nHora: ${d.time}\nPersonas: ${d.people}\nNombre: ${d.name}${d.note ? "\nObs.: " + d.note : ""}`,
      sumDate: "Día", sumTime: "Hora", sumPeople: "Personas", sumName: "Nombre" }
  };
  let lang = store.get("lang") || "pt";
  if (!UI[lang]) lang = "pt";
  const t = (k) => UI[lang][k] ?? UI.pt[k] ?? k;
  const L = (v) => (v && typeof v === "object" && !Array.isArray(v)) ? (v[lang] || v.pt || "") : (v ?? "");
  const wa = (msg) => S.whatsapp ? `https://wa.me/${S.whatsapp}?text=${encodeURIComponent(msg)}` : "";

  /* ---------- Vídeo do topo: versão telemóvel ou computador ---------- */
  const hv = $("#heroVideo");
  if (hv) {
    const desk = matchMedia("(min-aspect-ratio: 4/5)").matches;
    hv.poster = desk ? "img/hero-poster-desk.webp?v=4" : "img/hero-poster.webp?v=4";
    hv.src = desk ? "img/hero-desk.mp4?v=4" : "img/hero.mp4?v=4";
    hv.muted = true;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { hv.removeAttribute("autoplay"); }
    else { const p = hv.play(); if (p && p.catch) p.catch(() => {}); }
  }

  /* ---------- Proteção da demonstração (© Franco Brito) ---------- */
  document.addEventListener("contextmenu", (e) => { if (e.target.closest("img, video, .map__shield, .map__vid")) e.preventDefault(); });
  document.addEventListener("dragstart", (e) => { if (e.target.closest("img, video")) e.preventDefault(); });
  document.addEventListener("keydown", (e) => { if ((e.ctrlKey || e.metaKey) && ["s", "u"].includes(e.key.toLowerCase())) e.preventDefault(); });
  try { console.log("%c© 2026 Franco Brito — demonstração privada. Proibida a cópia ou recriação (incluindo com IA).", "font:600 13px sans-serif;color:#0f2a4a"); } catch (_) {}

  /* ---------- Menu móvel ---------- */
  const drawer = $("#drawer"), burger = $("#burger");
  const openDrawer = (o) => { drawer.classList.toggle("open", o); drawer.setAttribute("aria-hidden", String(!o)); burger.setAttribute("aria-expanded", String(o)); document.body.classList.toggle("lock", o); if (o) $("#drawerClose").focus(); };
  burger.addEventListener("click", () => openDrawer(true));
  $("#drawerClose").addEventListener("click", () => openDrawer(false));
  drawer.addEventListener("click", (e) => { if (e.target === drawer || e.target.closest("nav a")) openDrawer(false); });
  addEventListener("keydown", (e) => { if (e.key === "Escape" && drawer.classList.contains("open")) openDrawer(false); });

  /* Botão fixo "Reservar" no telemóvel: só depois do topo e escondido na secção de reservas */
  const fab = $("#fab");
  const onScroll = () => {
    const r = $("#reservas").getBoundingClientRect(), m = $("#map").getBoundingClientRect();
    fab.classList.toggle("hide", scrollY < innerHeight * .7 || (r.top < innerHeight && r.bottom > 0) || (m.top < innerHeight - 90 && m.bottom > 90));
  };
  addEventListener("scroll", onScroll, { passive: true });
  addEventListener("resize", onScroll, { passive: true });
  addEventListener("load", onScroll);

  /* Parallax suave do padrão marinho: o fundo "nada" mais devagar que o conteúdo */
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const rootStyle = document.documentElement.style;
    let ticking = false;
    const para = () => { rootStyle.setProperty("--py", (scrollY * 0.22).toFixed(1) + "px"); ticking = false; };
    addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(para); } }, { passive: true });
    para();
  }

  /* ---------- Horário ---------- */
  const openState = () => {
    const now = new Date(), d = now.getDay(), m = now.getHours() * 60 + now.getMinutes();
    if (d === S.diaFecho) return ["off", t("closedToday")];
    if (m >= 720 && m < 1410) return ["on", t("openNow")];
    if (m < 720) return ["off", t("opensAt")];
    return ["off", t("closedNow")];
  };

  /* ---------- Menu: uma imagem em ecrã inteiro, sem scroll, com zoom ---------- */
  const mv = $("#menuViewer"), stage = $("#mvStage"), mImg = $("#mvImg");
  let z = 1, tx = 0, ty = 0;
  const pts = new Map(); let pinch0 = null, pan0 = null, lastTap = 0;
  const clampPan = () => {
    const r = stage.getBoundingClientRect();
    const w = mImg.offsetWidth * z, h = mImg.offsetHeight * z;
    const mx = Math.max(0, (w - r.width) / 2), my = Math.max(0, (h - r.height) / 2);
    tx = Math.min(mx, Math.max(-mx, tx)); ty = Math.min(my, Math.max(-my, ty));
  };
  const apply = () => { if (z <= 1) { z = 1; tx = 0; ty = 0; } clampPan(); mImg.style.transform = `translate(${tx}px, ${ty}px) scale(${z})`; stage.classList.toggle("zoomed", z > 1); };
  const zoomAt = (nz, cx, cy) => {
    nz = Math.min(5, Math.max(1, nz));
    const r = stage.getBoundingClientRect(); const ox = cx - (r.left + r.width / 2), oy = cy - (r.top + r.height / 2);
    tx = ox - (ox - tx) * (nz / z); ty = oy - (oy - ty) * (nz / z); z = nz; apply();
  };
  const center = () => { const r = stage.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; };
  const SHEETS = ["dia", "carta"]; let sheet = "dia";
  const showSheet = (k) => {
    sheet = k; mImg.src = `img/menu-${k}-${lang}.webp?v=2.5`; mImg.alt = t(k === "dia" ? "tabDia" : "tabCarta");
    $$(".mv__tab").forEach((b) => b.setAttribute("aria-selected", String(b.dataset.sheet === k)));
    z = 1; tx = 0; ty = 0; apply();
  };
  const step = (d) => showSheet(SHEETS[(SHEETS.indexOf(sheet) + d + SHEETS.length) % SHEETS.length]);
  $$(".mv__tab").forEach((b) => b.addEventListener("click", () => showSheet(b.dataset.sheet)));
  $("#mvPrev").addEventListener("click", () => step(-1));
  $("#mvNext").addEventListener("click", () => step(1));
  addEventListener("keydown", (e) => { if (!mv.open) return; if (e.key === "ArrowLeft") step(-1); if (e.key === "ArrowRight") step(1); });
  const openMenu = () => {
    showSheet("dia");
    z = 1; tx = 0; ty = 0; apply();
    mv.showModal(); document.body.classList.add("lock");
    $("#mvTip").classList.remove("hide"); setTimeout(() => $("#mvTip").classList.add("hide"), 3500);
  };
  const closeMenu = () => { mv.close(); document.body.classList.remove("lock"); };
  mv.addEventListener("close", () => document.body.classList.remove("lock"));
  document.addEventListener("click", (e) => { if (e.target.closest("[data-open-menu]")) { e.preventDefault(); openMenu(); } });
  $("#mvClose").addEventListener("click", closeMenu);
  $("#mvIn").addEventListener("click", () => zoomAt(z * 1.6, ...center()));
  $("#mvOut").addEventListener("click", () => zoomAt(z / 1.6, ...center()));
  stage.addEventListener("wheel", (e) => { e.preventDefault(); zoomAt(z * (e.deltaY < 0 ? 1.15 : 1 / 1.15), e.clientX, e.clientY); }, { passive: false });
  stage.addEventListener("pointerdown", (e) => {
    stage.setPointerCapture(e.pointerId); pts.set(e.pointerId, [e.clientX, e.clientY]);
    if (pts.size === 2) { const [p, q] = [...pts.values()]; pinch0 = { d: Math.hypot(p[0] - q[0], p[1] - q[1]), z, cx: (p[0] + q[0]) / 2, cy: (p[1] + q[1]) / 2 }; pan0 = null; }
    else if (pts.size === 1) {
      const now = Date.now();
      if (now - lastTap < 300) { zoomAt(z > 1 ? 1 : 2.5, e.clientX, e.clientY); lastTap = 0; } else lastTap = now;
      pan0 = { x: e.clientX, y: e.clientY, tx, ty, moved: false };
    }
  });
  stage.addEventListener("pointermove", (e) => {
    if (!pts.has(e.pointerId)) return; pts.set(e.pointerId, [e.clientX, e.clientY]);
    if (pts.size === 2 && pinch0) { const [p, q] = [...pts.values()]; const d = Math.hypot(p[0] - q[0], p[1] - q[1]); zoomAt(pinch0.z * d / pinch0.d, pinch0.cx, pinch0.cy); }
    else if (pts.size === 1 && pan0 && z > 1) { tx = pan0.tx + (e.clientX - pan0.x); ty = pan0.ty + (e.clientY - pan0.y); pan0.moved = true; apply(); }
  });
  const up = (e) => { if (pts.size === 1 && pan0 && z === 1) { const dx = e.clientX - pan0.x, dy = e.clientY - pan0.y; if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.4) step(dx < 0 ? 1 : -1); } pts.delete(e.pointerId); if (pts.size < 2) pinch0 = null; if (pts.size === 0) pan0 = null; };
  stage.addEventListener("pointerup", up); stage.addEventListener("pointercancel", up);
  addEventListener("resize", () => { if (mv.open) apply(); });

  /* ---------- Críticas (rotativas) ---------- */
  const Q = S.criticas || [];
  let qi = 0, qTimer = null;
  const showQ = (i) => {
    qi = (i + Q.length) % Q.length;
    $$("#quotes .quote").forEach((el, j) => el.classList.toggle("on", j === qi));
    $$("#qDots button").forEach((b, j) => b.setAttribute("aria-selected", String(j === qi)));
  };
  const drawQuotes = () => {
    $("#quotes").innerHTML = Q.map(([who, q]) => `<blockquote class="quote"><p>“${esc(L(q))}”</p><footer><cite>${esc(who)}</cite>Google</footer></blockquote>`).join("");
    $("#qDots").innerHTML = Q.map((_, i) => `<button role="tab" aria-label="${i + 1}" aria-selected="false" data-i="${i}"></button>`).join("");
    showQ(qi);
  };
  $("#qDots").addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b) return; showQ(+b.dataset.i); restartQ(); });
  const restartQ = () => { clearInterval(qTimer); if (!matchMedia("(prefers-reduced-motion: reduce)").matches) qTimer = setInterval(() => showQ(qi + 1), 6500); };

  /* ---------- Histórias (estilo Instagram) ---------- */
  const ST = S.stories || [];
  const sv = $("#storyViewer"), svVideo = $("#svVideo"), svBars = $("#svBars");
  let si = 0, svTimer = null;
  const drawStories = () => {
    $("#storyRow").innerHTML = ST.map(([k, lab], i) => `
      <button type="button" class="story" data-i="${i}" aria-label="${esc(L(lab))}">
        <span class="story__media"><img src="stories/${k}.webp" alt="" width="360" height="640" loading="lazy" decoding="async"></span>
        <span class="story__ring" aria-hidden="true"></span>
        <span class="story__play" aria-hidden="true">▶</span>
        <span class="story__label">${esc(L(lab))}</span>
      </button>`).join("");
    svBars.innerHTML = ST.map(() => `<span><i></i></span>`).join("");
  };
  const svFill = () => {
    $$("#svBars i").forEach((b, j) => { b.style.width = j < si ? "100%" : j > si ? "0%" : (svVideo.duration ? (svVideo.currentTime / svVideo.duration * 100).toFixed(1) + "%" : "0%"); });
    if (sv.open) svTimer = requestAnimationFrame(svFill);
  };
  const svShow = (i) => {
    if (i < 0) i = 0;
    if (i >= ST.length) { svClose(); return; }
    si = i; const [k, lab] = ST[si];
    $("#svLabel").textContent = L(lab);
    svVideo.poster = `stories/${k}.webp`; svVideo.src = `stories/${k}.mp4`; svVideo.muted = true;
    const p = svVideo.play(); if (p && p.catch) p.catch(() => {});
    const nx = ST[si + 1]; if (nx) { const l = document.createElement("link"); l.rel = "preload"; l.as = "video"; l.href = `stories/${nx[0]}.mp4`; document.head.appendChild(l); }
  };
  const svOpen = (i) => { sv.showModal(); document.body.classList.add("lock"); svShow(i); cancelAnimationFrame(svTimer); svFill(); };
  const svClose = () => { svVideo.pause(); svVideo.removeAttribute("src"); svVideo.load(); cancelAnimationFrame(svTimer); if (sv.open) sv.close(); document.body.classList.remove("lock"); };
  svVideo.addEventListener("ended", () => svShow(si + 1));
  $("#storyRow").addEventListener("click", (e) => { const b = e.target.closest(".story"); if (b) svOpen(+b.dataset.i); });
  $("#svNext").addEventListener("click", () => svShow(si + 1));
  $("#svPrev").addEventListener("click", () => svShow(si - 1));
  $("#svClose").addEventListener("click", svClose);
  $("#svCta").addEventListener("click", () => svClose());
  sv.addEventListener("close", () => { svVideo.pause(); document.body.classList.remove("lock"); });
  sv.addEventListener("click", (e) => { if (e.target === sv) svClose(); });
  addEventListener("keydown", (e) => { if (!sv.open) return; if (e.key === "ArrowRight") svShow(si + 1); if (e.key === "ArrowLeft") svShow(si - 1); });
  let sy0 = null;
  sv.addEventListener("pointerdown", (e) => { sy0 = [e.clientX, e.clientY]; svVideo.pause(); });
  sv.addEventListener("pointerup", (e) => { if (!sy0) return; const dy = e.clientY - sy0[1], dx = e.clientX - sy0[0]; sy0 = null; if (dy > 90 && Math.abs(dy) > Math.abs(dx)) { svClose(); return; } if (sv.open && svVideo.paused) { const p = svVideo.play(); if (p && p.catch) p.catch(() => {}); } });

  /* ---------- Mascote: espreita quando a carta aparece; tocar = nova frase ---------- */
  const mascot = $("#mascot");
  if (mascot) {
    let mi = 0, hideT = null;
    const say = () => { const msgs = t("mascot"); $("#mascotBubble").textContent = msgs[mi % msgs.length]; mi++; };
    const popUp = (ms) => { say(); mascot.classList.add("up"); clearTimeout(hideT); hideT = setTimeout(() => mascot.classList.remove("up"), ms || 4200); };
    if ("IntersectionObserver" in window) {
      const mio = new IntersectionObserver((es) => es.forEach((en) => { if (en.isIntersecting) { setTimeout(() => popUp(4200), 700); mio.unobserve(en.target); } }), { threshold: .6 });
      mio.observe(mascot);
    }
    $("#mascotBtn").addEventListener("click", () => { mascot.classList.remove("wiggle"); void mascot.offsetWidth; mascot.classList.add("wiggle"); popUp(3500); });
    mascot.addEventListener("mouseenter", () => popUp(3000));
  }

  /* ---------- Galeria + lightbox ---------- */
  const G = S.galeria || [];
  const lb = $("#lb"), lbImg = $("#lbImg"); let li = 0;
  const show = (i) => { li = (i + G.length) % G.length; lbImg.src = G[li][0]; lbImg.alt = L(G[li][1]); $("#lbCap").textContent = L(G[li][1]); };
  const openLb = (i) => { show(i); lb.hidden = false; document.body.classList.add("lock"); $("#lbX").focus(); };
  const closeLb = () => { lb.hidden = true; document.body.classList.remove("lock"); };
  $("#gal").addEventListener("click", (e) => { const b = e.target.closest(".gal__item"); if (b) openLb(+b.dataset.i); });
  $("#lbX").addEventListener("click", closeLb);
  $("#lbPrev").addEventListener("click", () => show(li - 1));
  $("#lbNext").addEventListener("click", () => show(li + 1));
  lb.addEventListener("click", (e) => { if (e.target === lb) closeLb(); });
  addEventListener("keydown", (e) => { if (lb.hidden) return; if (e.key === "Escape") closeLb(); if (e.key === "ArrowLeft") show(li - 1); if (e.key === "ArrowRight") show(li + 1); });
  let x0 = null;
  lb.addEventListener("pointerdown", (e) => { x0 = e.clientX; });
  lb.addEventListener("pointerup", (e) => { if (x0 === null) return; const dx = e.clientX - x0; x0 = null; if (Math.abs(dx) > 40) show(li + (dx < 0 ? 1 : -1)); });

  /* ---------- Reservas ---------- */
  const fDate = $("#fDate"), fTime = $("#fTime"), fPeople = $("#fPeople");
  const iso = (d) => new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  const today = new Date();
  fDate.min = iso(today);
  const first = new Date(today); if (first.getDay() === S.diaFecho) first.setDate(first.getDate() + 1);
  fDate.value = iso(first);
  const slots = []; for (let h = 12; h <= 22; h++) for (const m of ["00", "30"]) slots.push(`${h}:${m}`);
  fTime.innerHTML = slots.map((s) => `<option${s === "20:00" ? " selected" : ""}>${s}</option>`).join("");
  const drawPeople = () => {
    const v = fPeople.value || "2";
    fPeople.innerHTML = Array.from({ length: 12 }, (_, i) => `<option value="${i + 1}">${esc(t("people")(i + 1))}</option>`).join("") + `<option value="13+">${esc(t("morePeople"))}</option>`;
    fPeople.value = v;
  };
  const fmtDate = (s) => { try { return new Date(s + "T12:00").toLocaleDateString(lang === "pt" ? "pt-PT" : lang, { weekday: "long", day: "numeric", month: "long" }); } catch (e) { return s; } };
  $("#bookForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const err = $("#fErr"), name = $("#fName").value.trim();
    const fail = (m) => { err.textContent = m; err.hidden = false; };
    if (!fDate.value) return fail(t("errDate"));
    if (fDate.value < fDate.min) return fail(t("errPast"));
    if (new Date(fDate.value + "T12:00").getDay() === S.diaFecho) return fail(t("errClosed"));
    if (!name) { $("#fName").focus(); return fail(t("errName")); }
    err.hidden = true;
    const d = { date: fmtDate(fDate.value), time: fTime.value, people: fPeople.options[fPeople.selectedIndex].text, name, note: $("#fNote").value.trim() };
    const msg = t("msg")(d), link = wa(msg);
    $("#bookDoneBody").innerHTML = `<button class="modal__x" data-close aria-label="${esc(t("close"))}">✕</button>
      <div class="modal__pad"><h3>${esc(t("doneT"))}</h3>
      <ul class="book-sum"><li><span>${esc(t("sumDate"))}</span><span>${esc(d.date)}</span></li><li><span>${esc(t("sumTime"))}</span><span>${esc(d.time)}</span></li><li><span>${esc(t("sumPeople"))}</span><span>${esc(d.people)}</span></li><li><span>${esc(t("sumName"))}</span><span>${esc(d.name)}</span></li></ul>
      ${link ? `<a class="btn btn--navy" href="${esc(link)}" target="_blank" rel="noopener">${esc(t("doneWa"))}</a>`
             : `<p>${esc(t("doneTxt"))}</p><p class="book-msg">${esc(msg)}</p><a class="btn btn--navy" href="tel:${esc(S.telefoneLink)}">${esc(t("doneCall"))} · ${esc(S.telefone)}</a><p class="note">${esc(t("doneDemo"))}</p>`}
      </div>`;
    $("#bookDone").showModal();
  });
  $("#bookDone").addEventListener("click", (e) => { if (e.target.id === "bookDone" || e.target.closest("[data-close]")) $("#bookDone").close(); });

  /* ---------- Desenhar tudo o que depende da língua ---------- */
  const render = () => {
    document.documentElement.lang = lang === "pt" ? "pt-PT" : lang;
    $$("[data-i18n]").forEach((el) => { el.textContent = t(el.dataset.i18n); });
    $$("[data-i18n-ph]").forEach((el) => { el.placeholder = t(el.dataset.i18nPh); });
    $$("[data-lang]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));
    $("#heroTexto").textContent = t("heroLead");
    $("#ratingLine").textContent = `${S.google.nota} ★ · ${S.google.criticas} ${t("reviews")}`;
    drawQuotes(); drawPeople(); drawStories();
    $("#domingoBand").textContent = S.domingo ? `${L(S.domingo.t)} · ${L(S.domingo.d)}` : "";
    $("#menuThumb").src = `img/menu-dia-${lang}-thumb.webp?v=2.5`;
    $("#gal").innerHTML = G.map(([src, cap], i) => `<button class="gal__item" data-i="${i}" aria-label="${esc(L(cap))}"><img src="${esc(src)}" alt="${esc(L(cap))}" loading="lazy" decoding="async" width="600" height="600"></button>`).join("");
    $("#faqList").innerHTML = (S.faq || []).map(([q, a]) => `<details><summary>${esc(L(q))}</summary><p>${esc(L(a))}</p></details>`).join("");
    const td = new Date().getDay();
    const hor = (S.horario || []).map(([d, h], i) => { const isToday = (td === S.diaFecho) === (i === 1); return `<li class="${isToday ? "today" : ""}"><span>${esc(L(d))}</span><span>${esc(L(h))}</span></li>`; }).join("");
    const [st, txt] = openState();
    $("#contactInfo").innerHTML = `
      <p>${esc(S.morada)}</p>
      <p class="open-now"><span class="dot${st === "on" ? "" : " dot--off"}" aria-hidden="true"></span>${esc(txt)}</p>
      <ul class="hours">${hor}</ul>
      <p><a href="tel:${esc(S.telefoneLink)}">${esc(S.telefone)}</a> · <a href="mailto:${esc(S.email)}">${esc(S.email)}</a></p>
      <div class="info__btns"><a class="btn btn--navy" href="#reservas">${esc(t("bookTable"))}</a><a class="btn btn--line-navy" href="${esc(S.mapaLink)}" target="_blank" rel="noopener">${esc(t("directions"))}</a></div>`;
    $("#ftrContact").innerHTML = `<li>Av. Amália Rodrigues 10C<br>2675-623 Odivelas</li><li><a class="ftr__more" href="${esc(S.mapaLink)}" target="_blank" rel="noopener">${esc(t("directions"))} →</a></li><li><a href="mailto:${esc(S.email)}">${esc(S.email)}</a></li>`;
    $("#ftrHours").innerHTML = (S.horario || []).map(([d, h]) => `<li class="ftr__hour"><span>${esc(L(d))}</span><span>${esc(L(h))}</span></li>`).join("") + `<li class="ftr__open"><span class="dot${st === "on" ? "" : " dot--off"}" aria-hidden="true"></span>${esc(txt)}</li>`;
    $("#ftrDomingo").textContent = S.domingo ? `${L(S.domingo.t)} · ${L(S.domingo.d)}` : "";
    $("#ftrLegal").textContent = `© ${new Date().getFullYear()} ${S.empresa}${S.nif ? " · NIF " + S.nif : ""}`;
    observe();
  };
  $$("[data-lang]").forEach((b) => b.addEventListener("click", () => { lang = b.dataset.lang; store.set("lang", lang); render(); }));

  /* ---------- Cookies + mapa só com consentimento ---------- */
  const ck = $("#cookies");
  /* Mapa: primeiro a animação do percurso; quando acaba, funde-se no Google Maps */
  const mapEl = $("#map"), mapVid = $("#mapVid"), mapGate = $("#mapGate"), mapRep = $("#mapReplay");
  const vert = () => mapEl.clientWidth / Math.max(1, mapEl.clientHeight) < 0.9;
  const vSuf = vert() ? "" : "-h";
  mapVid.poster = `img/rota-demo${vSuf}.webp?v=2`;
  mapEl.style.backgroundImage = `url("img/rota-demo${vSuf}-end.webp?v=2")`;
  let vidSet = false, started = false, live = false;
  const mkFrame = () => { const f = document.createElement("iframe"); f.src = S.mapa; f.title = "Mapa"; f.referrerPolicy = "no-referrer-when-downgrade"; f.addEventListener("load", () => { f.dataset.ok = "1"; }, { once: true }); mapEl.prepend(f); return f; };
  const loadMap = () => {
    if (!S.mapa) return;
    let f = $("#map iframe");
    const go = () => { if (live) return; live = true; mapEl.classList.add("map--live"); mapRep.hidden = false; mapVid.pause(); };
    mapGate.hidden = true;
    if (f && f.dataset.ok) return go();
    if (!f) f = mkFrame();
    f.addEventListener("load", () => setTimeout(go, 300), { once: true });
    setTimeout(go, 15000);
  };
  const mapEnd = () => { if (store.get("cookies") === "sim") loadMap(); else { mapGate.hidden = false; mapRep.hidden = false; } };
  const playRoute = () => {
    if (!vidSet) { mapVid.src = `img/rota-demo${vSuf}.mp4?v=3`; vidSet = true; }
    if (S.mapa && !$("#map iframe") && store.get("cookies") === "sim") mkFrame();
    started = true; live = false; mapEl.classList.remove("map--live"); mapGate.hidden = true; mapRep.hidden = true;
    mapVid.currentTime = 0; const p = mapVid.play(); if (p && p.catch) p.catch(() => {});
  };
  mapVid.addEventListener("ended", mapEnd);
  mapRep.addEventListener("click", playRoute);
  /* Som: o vídeo arranca sem som (regra dos navegadores); o botão ou um toque ligam-no */
  const mapSnd = $("#mapSnd");
  const setSnd = (on) => { mapVid.muted = !on; mapSnd.classList.toggle("on", on); mapSnd.setAttribute("aria-label", on ? "Desligar som" : "Ligar som"); };
  mapSnd.addEventListener("click", () => {
    setSnd(mapVid.muted);
    if (!started) playRoute(); else if (!live && mapVid.paused && !mapVid.ended) mapVid.play().catch(() => {});
  });
  /* Começa a carregar o vídeo antes de o mapa aparecer */
  if ("IntersectionObserver" in window) { const pre = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) { if (!vidSet) { mapVid.preload = "auto"; mapVid.src = `img/rota-demo${vSuf}.mp4?v=3`; vidSet = true; } pre.disconnect(); } }, { rootMargin: "900px 0px" }); pre.observe(mapEl); }
  /* Um toque: retoma o vídeo se estiver parado · dois toques: salta para o Google Maps */
  let mapTap = 0;
  $(".map__shield").addEventListener("click", () => {
    const now = Date.now();
    if (now - mapTap < 450) { mapTap = 0; if (!live) { mapVid.pause(); mapEnd(); } return; }
    mapTap = now;
    if (!started) playRoute(); else if (!live && mapVid.paused && !mapVid.ended) mapVid.play().catch(() => {}); else if (!live && mapVid.muted) setSnd(true);
  });
  if (matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) mapEnd();
  else new IntersectionObserver((es) => es.forEach((en) => {
    if (en.isIntersecting) { if (!started) playRoute(); else if (!live && mapVid.paused && !mapVid.ended && mapGate.hidden) mapVid.play().catch(() => {}); }
    else if (!live && !mapVid.paused) mapVid.pause();
  }), { threshold: .25 }).observe(mapEl);
  const decide = (yes) => { store.set("cookies", yes ? "sim" : "nao"); ck.hidden = true; if (yes) { if (!mapGate.hidden) loadMap(); else if (S.mapa && !$("#map iframe")) mkFrame(); } };
  $("#ckYes").addEventListener("click", () => decide(true));
  $("#ckNo").addEventListener("click", () => decide(false));
  $("#mapBtn")?.addEventListener("click", () => decide(true));
  $("#cookiePrefs").addEventListener("click", () => { ck.hidden = false; });

  /* ---------- Aparecer ao fazer scroll ---------- */
  let io = null;
  if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    io = new IntersectionObserver((es) => es.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } }), { rootMargin: "0px 0px -8% 0px" });
  }
  function observe() { if (!io) return; $$(".split__txt, .carta__cover, .book__inner, .info__txt").forEach((el) => { if (!el.classList.contains("rv")) { el.classList.add("rv"); io.observe(el); } }); }

  render();
  restartQ();
  onScroll();
  const prev = store.get("cookies");
  if (!prev) ck.hidden = false;
})();
