/* Upsell 2 e Upsell 3: barra de progresso, revelar ao rolar e barra fixa.
   (Preços, botões e links vêm de /funil/funil.js + /funil/config.js.) */
(function () {
  var fill = document.getElementById("pfill"), lbl = document.getElementById("pct");
  var alvo = +document.body.getAttribute("data-progresso") || 80, p = 0;
  if (fill && lbl) (function passo() { if (p < alvo) { p++; fill.style.width = p + "%"; lbl.textContent = p + "%"; setTimeout(passo, 16); } })();

  var els = document.querySelectorAll(".rv");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }); }, { threshold: .12 });
    els.forEach(function (el) { io.observe(el); });
  } else els.forEach(function (el) { el.classList.add("in"); });

  /* barra fixa: aparece depois que o cartão da oferta sai da tela e some ao chegar no final */
  var st = document.getElementById("sticky"), of = document.getElementById("oferta"), fim = document.querySelector(".final");
  if (!st || !of || !fim) return;
  function ver() { st.classList.toggle("on", of.getBoundingClientRect().bottom < 0 && fim.getBoundingClientRect().top > innerHeight * .8); }
  addEventListener("scroll", ver, { passive: true });
  ver();
})();
