/* Back redirect dos upsells: o primeiro "Voltar" do navegador abre um aviso em vez de sair.
   Como funciona (History API):
   1. Ao carregar, a página duplica a própria entrada do histórico com pushState (marcada com funilVoltar).
   2. O "Voltar" sai da cópia e cai na entrada original, ainda nesta página: dispara popstate e o aviso abre.
   3. Daí em diante o histórico é o normal: um novo "Voltar" sai da página. O aviso aparece uma vez por
      página na sessão (sessionStorage), então não há loop.
   Obs.: no Chrome, a cópia só segura o "Voltar" depois que a pessoa tocar/clicar na página
   (regra do navegador contra sites que prendem o usuário); sem interação, o "Voltar" sai direto. */
(function () {
  var CHAVE = "funil-voltar:" + location.pathname, HASH = location.hash;

  function jaMostrou() { try { return !!sessionStorage.getItem(CHAVE); } catch (e) { return false; } }
  function marcar() { try { sessionStorage.setItem(CHAVE, "1"); } catch (e) {} }
  function armadilha(estado) { return !!(estado && estado.funilVoltar); }

  if (jaMostrou() || !window.history || !history.pushState || typeof HTMLDialogElement !== "function") return;
  if (!armadilha(history.state)) history.pushState({ funilVoltar: true }, "");

  var dlg;
  function montar() {
    dlg = document.createElement("dialog");
    dlg.className = "fv";
    dlg.setAttribute("aria-labelledby", "fv-titulo");
    dlg.innerHTML =
      '<div class="fv-caixa">' +
        '<span class="fv-ico" aria-hidden="true">⚠️</span>' +
        '<h2 class="fv-titulo" id="fv-titulo">Espere! Você está prestes a perder uma oportunidade exclusiva.</h2>' +
        '<p>Esta oferta foi liberada apenas porque você acabou de concluir sua compra.</p>' +
        '<p>Depois que você sair desta página, ela poderá não ficar disponível novamente.</p>' +
        '<p>Aproveite agora para complementar sua compra com uma condição exclusiva.</p>' +
        '<button type="button" class="fv-sim" data-fv="ficar">✅ SIM, QUERO APROVEITAR ESTA OFERTA</button>' +
        '<button type="button" class="fv-nao" data-fv="sair">Não, quero continuar sem esta oferta.</button>' +
      '</div>';
    dlg.addEventListener("click", function (e) {
      var acao = e.target.closest("[data-fv]");
      if (e.target === dlg || (acao && acao.getAttribute("data-fv") === "ficar")) dlg.close();
      else if (acao) { dlg.close(); history.back(); }
    });
    document.body.appendChild(dlg);
  }

  addEventListener("popstate", function aoVoltar(e) {
    /* ignora navegação que não é a saída da página: voltar para a cópia ou trocar de âncora (#topo) */
    if (armadilha(e.state) || location.hash !== HASH) return;
    removeEventListener("popstate", aoVoltar);
    marcar();
    if (!dlg) montar();
    dlg.showModal();
  });
})();
