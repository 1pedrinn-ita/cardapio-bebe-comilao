/* Planos (seção de oferta do index.html): "Quero o Plano Básico" abre o modal de upgrade em vez de ir ao checkout.
   Os links dos checkouts são ligados por /funil/funil.js a partir de /funil/config.js. */
(function () {
  var modal = document.getElementById("upgrade");
  var abrir = document.querySelector("[data-upgrade]");
  if (!modal || !abrir || typeof modal.showModal !== "function") return;

  /* tabela "Básico x Completo" montada a partir dos próprios cards (o conteúdo fica num lugar só) */
  var corpo = modal.querySelector("[data-comparativo]");
  var base = document.querySelector("[data-item-base]").textContent;
  var extras = document.querySelectorAll("[data-extras] li[data-x]");
  function linha(texto, noBasico) {
    var tr = document.createElement("tr");
    tr.innerHTML = '<th scope="row"></th><td></td><td class="pl-sim" aria-label="Incluído">✓</td>';
    tr.firstChild.textContent = texto;
    var td = tr.children[1];
    td.className = noBasico ? "pl-sim" : "pl-nao";
    td.textContent = noBasico ? "✓" : "✕";
    td.setAttribute("aria-label", noBasico ? "Incluído" : "Não incluído");
    corpo.appendChild(tr);
  }
  linha(base, true);
  extras.forEach(function (li) { linha(li.getAttribute("data-x"), false); });

  /* no card do Básico, o que ele NÃO tem (mesmos itens do Completo), com X vermelho */
  var faltam = document.querySelector("[data-faltam]");
  if (faltam) extras.forEach(function (li) {
    var item = document.createElement("li");
    item.className = "pl-falta";
    item.innerHTML = '<span class="pl-sr">Não inclui: </span>';
    item.appendChild(document.createTextNode(li.getAttribute("data-x")));
    faltam.appendChild(item);
  });

  abrir.addEventListener("click", function () { modal.showModal(); });
  modal.querySelector("[data-fechar]").addEventListener("click", function () { modal.close(); });
  /* clique fora do cartão (no fundo escuro) fecha */
  modal.addEventListener("click", function (e) { if (e.target === modal) modal.close(); });
  modal.addEventListener("close", function () { abrir.focus(); });
})();
