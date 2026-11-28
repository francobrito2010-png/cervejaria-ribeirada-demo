/* Aviso de visita para o Franco (ntfy.sh). Sem cookies, sem IP guardado aqui.
   Os teus aparelhos: abre uma vez o site com ?yo=1 e deixa de avisar nesse aparelho (?yo=0 volta a avisar). */
(() => {
  "use strict";
  const TOPIC = "ribeirada-9cf7e7798783";
  const ls = { get: (k) => { try { return localStorage.getItem(k); } catch { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch {} }, del: (k) => { try { localStorage.removeItem(k); } catch {} } };
  const ss = { get: (k) => { try { return sessionStorage.getItem(k); } catch { return null; } }, set: (k, v) => { try { sessionStorage.setItem(k, v); } catch {} } };

  const q = new URLSearchParams(location.search);
  if (q.get("yo") === "1") ls.set("rb-dono", "1");
  if (q.get("yo") === "0") ls.del("rb-dono");
  if (ls.get("rb-dono") || ss.get("rb-avisado") || navigator.webdriver) return;
  ss.set("rb-avisado", "1");

  const ua = navigator.userAgent;
  const dev = /iPhone/.test(ua) ? "iPhone" : /iPad/.test(ua) ? "iPad" : /Android/.test(ua) ? (/Mobile/.test(ua) ? "Android (telemóvel)" : "Android (tablet)") : /Windows/.test(ua) ? "PC Windows" : /Macintosh/.test(ua) ? "Mac" : "Outro";
  const n = (parseInt(ls.get("rb-visitas") || "0", 10) || 0) + 1;
  ls.set("rb-visitas", String(n));
  let from = "direto / QR";
  try { if (document.referrer) from = new URL(document.referrer).hostname; } catch {}
  const hora = new Date().toLocaleString("pt-PT", { timeZone: "Europe/Lisbon", weekday: "short", hour: "2-digit", minute: "2-digit", day: "2-digit", month: "2-digit" });

  const body = JSON.stringify({
    topic: TOPIC,
    title: n === 1 ? "🦈 Alguém abriu a demo da Ribeirada" : `🦈 Voltaram à demo (visita nº ${n} deste aparelho)`,
    message: `${dev} · ${hora}\nIdioma: ${navigator.language || "?"} · Ecrã ${screen.width}×${screen.height}\nVeio de: ${from}`,
    tags: ["eyes"],
    priority: n === 1 ? 4 : 3
  });
  const send = () => { try { fetch("https://ntfy.sh/", { method: "POST", body, keepalive: true, mode: "no-cors" }); } catch {} };
  /* espera 4 s: evita avisos de pré-visualizações de link (WhatsApp/Instagram) que abrem e fecham logo */
  setTimeout(() => { if (document.visibilityState !== "hidden") send(); else addEventListener("visibilitychange", () => { if (document.visibilityState === "visible") send(); }, { once: true }); }, 4000);
})();
