/* Funil Cozinha do Bebê: liga os botões aos checkouts (funil/config.js),
   desenha as ofertas das páginas novas e abre o Downsell 1 dentro do Upsell 1.
   Os parâmetros da URL (UTMs etc.) seguem para o próximo passo sem sobrescrever os do link. */
(function () {
  var CHK = window.FUNIL_CHECKOUTS || {}, OFR = window.FUNIL_OFERTAS || {};
  var PASSOS = window.FUNIL_PASSOS || {}, PRECOS = window.FUNIL_PRECOS || {};
  var qs = location.search;

  function comParams(url) {
    if (!qs) return url;
    try {
      var u = new URL(url, location.href);
      new URLSearchParams(qs).forEach(function (v, k) { if (!u.searchParams.has(k)) u.searchParams.set(k, v); });
      return u.toString();
    } catch (e) { return url; }
  }

  function ligar(raiz) {
    raiz.querySelectorAll("a[data-checkout]").forEach(function (a) {
      var url = CHK[a.getAttribute("data-checkout")] || "";
      if (/^https?:\/\//i.test(url)) { a.href = comParams(url); a.removeAttribute("aria-disabled"); }
      else a.setAttribute("aria-disabled", "true");
    });
    raiz.querySelectorAll("a[data-proximo]").forEach(function (a) {
      var v = a.getAttribute("data-proximo");
      a.href = comParams(PASSOS[v] || v);
    });
  }

  /* checkout ainda sem link: o botão não navega (evita página 404) */
  document.addEventListener("click", function (e) {
    var a = e.target && e.target.closest ? e.target.closest('a[data-checkout][aria-disabled="true"]') : null;
    if (!a) return;
    e.preventDefault();
    console.warn("[funil] Checkout ainda não configurado: " + a.getAttribute("data-checkout") + " (edite funil/config.js)");
  }, true);

  var MODELO_OFERTA =
    '<div class="eyebrow" data-c="eyebrow"></div>' +
    '<div class="mock" data-img><img decoding="async"></div>' +
    '<h2 data-c="titulo"></h2>' +
    '<p class="sub" data-c="subtitulo"></p>' +
    '<p class="was" data-w="preco_de"><s data-c="preco_de"></s></p>' +
    '<p class="for" data-c="preco_texto"></p>' +
    '<div class="price" data-w="preco"><small>R$</small><b data-p="int"></b><span data-p="cent"></span></div>' +
    '<p class="once" data-c="preco_info"></p>' +
    '<a class="btn" href="#"><span data-c="cta"></span><small data-c="cta_sub"></small></a>' +
    '<a class="no" href="#" data-c="recusa"></a>';

  function preencher(el, o) {
    el.querySelectorAll("[data-c]").forEach(function (n) {
      var v = o[n.getAttribute("data-c")];
      if (v) n.textContent = v; else n.remove();
    });
    el.querySelectorAll("[data-w]").forEach(function (n) { if (!o[n.getAttribute("data-w")]) n.remove(); });
  }

  function oferta(el, chave) {
    var o = OFR[chave];
    if (!o) return;
    el.innerHTML = MODELO_OFERTA;
    var img = el.querySelector("[data-img]");
    if (o.imagem) { img.firstChild.src = o.imagem; img.firstChild.alt = o.imagem_alt || ""; } else img.remove();
    var pr = String(o.preco || "").split(",");
    var pi = el.querySelector('[data-p="int"]'), pc = el.querySelector('[data-p="cent"]');
    if (pi) { pi.textContent = pr[0]; pc.textContent = pr[1] ? "," + pr[1] : ""; }
    el.querySelector(".btn").setAttribute("data-checkout", o.checkout);
    var no = el.querySelector(".no");
    if (no && o.recusa_vai_para) no.setAttribute("data-proximo", o.recusa_vai_para);
    else if (no) no.remove();
    preencher(el, o);
    ligar(el);
  }

  /* preços dos upsells (FUNIL_PRECOS): [data-preco] com <b>/<span> vira "37" + ",90"; sem eles, "R$ 37,90".
     [data-divisor] mostra o preço dividido (por dia, por semana) e só aparece com preço preenchido. */
  function precos() {
    document.querySelectorAll("[data-preco]").forEach(function (el) {
      var v = PRECOS[el.getAttribute("data-preco")] || "00,00", b = el.querySelector("b"), c = el.querySelector("span");
      if (b && c) { var p = v.split(","); b.textContent = p[0]; c.textContent = "," + (p[1] || "00"); }
      else el.textContent = "R$ " + v;
    });
    document.querySelectorAll("[data-divisor]").forEach(function (el) {
      var n = parseFloat(String(PRECOS[el.getAttribute("data-valor")] || "").replace(/\./g, "").replace(",", "."));
      if (!(n > 0)) return;
      el.querySelector("b").textContent = "R$ " + (n / +el.getAttribute("data-divisor")).toFixed(2).replace(".", ",");
      el.hidden = false;
    });
  }

  function obrigado(el) { preencher(el, OFR.obrigado || {}); }

  /* Downsell 1: abre por cima do Upsell 1 quando a pessoa clica em "Não quero" (a[data-downsell]) */
  function downsell() {
    var gatilhos = document.querySelectorAll("a[data-downsell]");
    if (!gatilhos.length) return;
    var chave = gatilhos[0].getAttribute("data-downsell");
    var m = document.createElement("div");
    m.className = "funil-modal";
    m.hidden = true;
    m.setAttribute("role", "dialog");
    m.setAttribute("aria-modal", "true");
    m.innerHTML = '<div class="funil-modal-in"><div class="offer"></div></div>';
    document.body.appendChild(m);
    oferta(m.querySelector(".offer"), chave);
    document.addEventListener("click", function (e) {
      var a = e.target && e.target.closest ? e.target.closest("a[data-downsell]") : null;
      if (!a) return;
      e.preventDefault();
      m.hidden = false;
      document.documentElement.classList.add("funil-trava");
      var btn = m.querySelector(".btn");
      if (btn) btn.focus({ preventScroll: true });
    });
  }

  function iniciar() {
    document.querySelectorAll("[data-oferta]").forEach(function (el) { oferta(el, el.getAttribute("data-oferta")); });
    document.querySelectorAll("[data-obrigado]").forEach(obrigado);
    downsell();
    precos();
    ligar(document);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", iniciar); else iniciar();
})();
