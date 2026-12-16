(function () {
  // roda uma vez só, mesmo se o script estiver instalado mais de uma vez na página
  if (window.__lpTrk) return;
  window.__lpTrk = true;
  var CFG = {"p":"cmvb8vz6g000a8jw06eeon9kq","pixel":"1828040761707315","api":"https://checkout.atomify.com.br/api/t/event","value":27.9};
  var BASE = "https://checkout.atomify.com.br"; // endereço oficial do checkout (ex: https://pagamento.seudominio.com)
  var KEYS = ["utm_source","utm_medium","utm_campaign","utm_content","utm_term","src","sck","fbclid"];
  var STORE = "lp_trk", TTL = 7 * 24 * 3600 * 1000, YEAR = 365 * 24 * 3600, D90 = 90 * 24 * 3600;
  var me = document.currentScript && document.currentScript.src;
  var origin = me ? new URL(me).origin : "";
  var q = new URLSearchParams(location.search);

  // Pixel: baixa o fbevents.js JÁ, em paralelo com o resto (antes só começava depois de buscar o IP,
  // e a Meta perdia visita de quem saía antes do PageView). Os eventos entram na fila e saem assim que ele chega.
  function stub() {
    if (window.fbq) return;
    var f = window.fbq = function () { f.callMethod ? f.callMethod.apply(f, arguments) : f.queue.push(arguments); };
    if (!window._fbq) window._fbq = f;
    f.push = f; f.loaded = true; f.version = "2.0"; f.queue = [];
    var s = document.createElement("script"); s.async = true; s.src = "https://connect.facebook.net/en_US/fbevents.js";
    (document.head || document.documentElement).appendChild(s);
  }
  if (CFG && CFG.pixel) stub();

  function getCookie(n) { var m = document.cookie.match(new RegExp("(?:^|; )" + n + "=([^;]*)")); return m ? decodeURIComponent(m[1]) : ""; }
  // domínio principal (ex: paorecheado.atomify.com.br -> .atomify.com.br), para o checkout
  // em checkout.atomify.com.br enxergar os mesmos cookies da página de vendas
  function rootDomain() {
    var h = location.hostname;
    if (/^[\d.]+$/.test(h) || h.indexOf(".") < 0) return "";
    var p = h.split("."), n = /\.(com|net|org|gov|edu)\.[a-z]{2}$/.test(h) ? 3 : 2;
    return p.length > n ? "." + p.slice(-n).join(".") : "." + h;
  }
  var ROOT = rootDomain();
  // grava no domínio principal; se o navegador recusar (ex: endereço provisório *.b-cdn.net), grava só nesta página
  function setCookie(n, v, maxAge) {
    var base = n + "=" + encodeURIComponent(v) + "; max-age=" + maxAge + "; path=/; SameSite=Lax";
    if (ROOT) { document.cookie = base + "; domain=" + ROOT; if (getCookie(n) === v) return; }
    document.cookie = base;
  }
  function uid() { return (window.crypto && crypto.randomUUID) ? crypto.randomUUID() : Date.now().toString(36) + Math.random().toString(36).slice(2); }

  // UTMs (guardadas por 7 dias para quem volta sem elas)
  function loadParams() {
    var found = {}, any = false;
    KEYS.forEach(function (k) { var v = q.get(k); if (v) { found[k] = v; any = true; } });
    try {
      if (any) { localStorage.setItem(STORE, JSON.stringify({ p: found, t: Date.now() })); return found; }
      var s = JSON.parse(localStorage.getItem(STORE) || "null");
      return s && Date.now() - s.t < TTL ? s.p : {};
    } catch (e) { return found; }
  }
  var params = loadParams();

  // ID do visitante e cookies da Meta
  var vid = getCookie("lp_vid") || q.get("lpvid") || uid();
  setCookie("lp_vid", vid, YEAR);
  var fbp = getCookie("_fbp") || q.get("fbp");
  if (!fbp) fbp = "fb.1." + Date.now() + "." + Math.floor(Math.random() * 1e10);
  setCookie("_fbp", fbp, D90);
  var fbc = getCookie("_fbc") || q.get("fbc") || "";
  if (q.get("fbclid") && fbc.split(".").pop() !== q.get("fbclid")) fbc = "fb.1." + Date.now() + "." + q.get("fbclid");
  if (fbc) setCookie("_fbc", fbc, D90);

  // dia, horário, página, IP... (mesmos parâmetros extras que o servidor envia; horário de Brasília)
  var DAYS = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
  var MONTHS = ["January","February","March","April","May","June","July","August","September","October","November","December"];
  function extras(ip) {
    var now = new Date(), br = new Date(now.getTime() - 3 * 3600 * 1000), h = br.getUTCHours();
    var x = {
      event_day: DAYS[br.getUTCDay()], event_day_in_month: br.getUTCDate(), event_month: MONTHS[br.getUTCMonth()],
      event_time: Math.floor(now.getTime() / 1000), event_time_interval: h + "-" + ((h + 1) % 24),
      event_url: location.href, event_source_url: location.href, page_title: document.title,
      client_user_agent: navigator.userAgent, external_id: vid, fbp: fbp
    };
    if (fbc) x.fbc = fbc;
    if (ip) x.client_ip_address = ip;
    return x;
  }

  // Pixel + API de Conversões
  function fire(ip) {
    stub();
    window.fbq("init", CFG.pixel, { external_id: vid });
    ["PageView", "ViewContent"].forEach(function (ev) {
      var id = uid(), data = extras(ip);
      if (ev === "ViewContent") { data.content_ids = [CFG.p]; data.content_type = "product"; data.currency = "BRL"; data.value = CFG.value; }
      window.fbq("track", ev, data, { eventID: id });
      var payload = JSON.stringify({ e: ev, id: id, p: CFG.p, u: location.href, t: document.title, fbp: fbp, fbc: fbc, vid: vid, fbclid: params.fbclid || "" });
      try { navigator.sendBeacon(CFG.api, new Blob([payload], { type: "text/plain" })); }
      catch (e) { fetch(CFG.api, { method: "POST", body: payload, keepalive: true, mode: "no-cors" }); }
      // também avisa o Google Tag Manager, se a página usar (para Google Ads, TikTok etc.)
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({ event: "lp_" + ev.toLowerCase(), event_id: id, visitor_id: vid, product_id: CFG.p });
    });
  }
  if (CFG && CFG.pixel) {
    // busca o IP (o navegador não sabe o próprio); se demorar mais de 0,5 s, dispara sem ele (o servidor manda o IP pela API de Conversões)
    var done = false;
    var go = function (ip) { if (!done) { done = true; fire(ip); } };
    setTimeout(function () { go(""); }, 500);
    try {
      var ctx = CFG.api.replace("/event", "/ctx") + "?fbp=" + encodeURIComponent(fbp) + "&fbc=" + encodeURIComponent(fbc) + "&vid=" + encodeURIComponent(vid);
      fetch(ctx, { cache: "no-store", credentials: "include" })
        .then(function (r) { return r.json(); }).then(function (j) { go(j.ip || ""); })
        .catch(function () { go(""); });
    } catch (e) { go(""); }
  }

  function idFrom(v) { var p = String(v || "").split("::")[0].split("|").pop(); return /^\d{5,}$/.test(p) ? p : ""; }

  function decorate(a) {
    var u;
    try { u = new URL(a.href, location.href); } catch (e) { return; }
    // link do seu checkout em qualquer endereço (vercel.app, pagamento.seudominio...): /pay/CODIGO
    var own = (origin && u.origin === origin && u.pathname.indexOf("/pay/") === 0) || /^\/pay\/[A-Z2-9]{10}\/?$/.test(u.pathname);
    var hotmart = /(^|\.)hotmart\.com$/.test(u.hostname) && /^(pay|go)\./.test(u.hostname);
    if (!own && !hotmart) return;
    KEYS.forEach(function (k) { if (params[k] && !u.searchParams.get(k)) u.searchParams.set(k, params[k]); });
    if (own) {
      // manda para o endereço oficial do checkout, mesmo se o botão usar um endereço antigo
      if (BASE) { var b = new URL(BASE); u.protocol = b.protocol; u.host = b.host; }
      // o checkout é outro domínio: leva junto o visitante e os cookies da Meta
      u.searchParams.set("lpvid", vid);
      u.searchParams.set("fbp", fbp);
      if (fbc) u.searchParams.set("fbc", fbc);
    }
    if (hotmart) {
      if (params.utm_source && !u.searchParams.get("src")) u.searchParams.set("src", params.utm_source);
      var c = idFrom(params.utm_campaign), st = idFrom(params.utm_medium), ad = idFrom(params.utm_content);
      // nunca sobrescreve um xcod que já exista (ex: de outra ferramenta de rastreamento)
      if ((c || st || ad) && !u.searchParams.get("xcod")) u.searchParams.set("xcod", "lp." + c + "." + st + "." + ad);
      // a venda volta da Hotmart com o sck: é assim que a Compra acha este visitante (fbp, fbc, IP) e vai para a Meta
      if (CFG && CFG.pixel) u.searchParams.set("sck", "lpv" + vid);
    }
    if (a.href !== u.toString()) a.href = u.toString();
  }

  function all() { var l = document.querySelectorAll("a[href]"); for (var i = 0; i < l.length; i++) decorate(l[i]); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", all); else all();
  // clique para o checkout da Hotmart: InitiateCheckout (no nosso checkout ele sai da própria página de pagamento)
  var lastIC = 0;
  function initiateCheckout() {
    if (!CFG || !CFG.pixel || Date.now() - lastIC < 20000) return;
    lastIC = Date.now();
    var id = uid(), data = extras("");
    window.fbq("track", "InitiateCheckout", data, { eventID: id });
    var payload = JSON.stringify({ e: "InitiateCheckout", id: id, p: CFG.p, u: location.href, t: document.title, fbp: fbp, fbc: fbc, vid: vid, fbclid: params.fbclid || "" });
    try { navigator.sendBeacon(CFG.api, new Blob([payload], { type: "text/plain" })); }
    catch (e) { fetch(CFG.api, { method: "POST", body: payload, keepalive: true, mode: "no-cors" }); }
  }

  // links criados depois (botões que aparecem com atraso, pop-ups)
  document.addEventListener("click", function (e) {
    var a = e.target && e.target.closest ? e.target.closest("a[href]") : null;
    if (!a) return;
    decorate(a);
    try { var h = new URL(a.href).hostname; if (/(^|\.)hotmart\.com$/.test(h)) initiateCheckout(); } catch (x) {}
  }, true);
})();