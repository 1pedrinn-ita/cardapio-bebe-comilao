/* =====================================================================
   FUNIL COZINHA DO BEBÊ: único arquivo a editar quando os checkouts da
   Zuptos existirem. Cole cada link entre as aspas.
   Enquanto um link estiver vazio, o botão dele fica parado (não abre
   página quebrada) e avisa no Console qual placeholder falta.
   ===================================================================== */

window.FUNIL_CHECKOUTS = {
  CHECKOUT_FRONT_DOWNSELL_URL: "", // /downsell/
  CHECKOUT_UPSELL1_URL: "",        // /upsell1/ (botões "Quero")
  CHECKOUT_DOWNSELL1_URL: "",      // downsell que abre dentro do /upsell1/
  CHECKOUT_UPSELL2_URL: "",        // /upsell2/
  CHECKOUT_UPSELL3_URL: "",        // /upsell3/
  CHECKOUT_BACKREDIRECT_URL: "",   // /back-redirect/
  CHECKOUT_BASICO_URL: "",            // index.html: Plano Básico (R$ 14,90)
  CHECKOUT_COMPLETO_URL: "",          // index.html: Plano Completo (R$ 27,90)
  CHECKOUT_COMPLETO_DESCONTO_URL: ""  // index.html: modal de upgrade (R$ 19,90)
};

/* Preços do Upsell 2 e do Upsell 3, no formato "37,90".
   Vazio = a página mostra "00,00" e esconde o cálculo de valor por dia/semana. */
window.FUNIL_PRECOS = {
  UPSELL2_PRICE: "",
  UPSELL3_PRICE: ""
};

/* Para onde vai o "NÃO, QUERO CONTINUAR" de cada upsell. */
window.FUNIL_PASSOS = {
  NEXT_STEP_URL: "/upsell3/",  // saída do Upsell 2
  THANKYOU_URL: "/obrigado/"   // saída do Upsell 3
};

/* Conteúdo das páginas em modelo (Downsell 1, downsell, back redirect, obrigado). Troque os textos entre colchetes.
   Campo vazio ("") = o bloco some da página.
   checkout: qual link acima o botão usa.
   recusa_vai_para: para onde vai o "Não, obrigado" (vazio = sem link de recusa). */
window.FUNIL_OFERTAS = {
  downsell1: {
    checkout: "CHECKOUT_DOWNSELL1_URL",
    recusa_vai_para: "/upsell2/",
    eyebrow: "[ETIQUETA DO DOWNSELL 1]",
    titulo: "[TÍTULO DO DOWNSELL 1]",
    subtitulo: "[SUBTÍTULO DO DOWNSELL 1]",
    imagem: "",
    imagem_alt: "",
    preco_de: "[PREÇO DE]",
    preco_texto: "[TEXTO ANTES DO PREÇO]",
    preco: "00,00",
    preco_info: "[INFORMAÇÃO DO PAGAMENTO]",
    cta: "[TEXTO DO BOTÃO]",
    cta_sub: "",
    recusa: "[TEXTO DO NÃO, OBRIGADO]"
  },
  "front-downsell": {
    checkout: "CHECKOUT_FRONT_DOWNSELL_URL",
    recusa_vai_para: "",
    eyebrow: "[ETIQUETA DO DOWNSELL]",
    titulo: "[TÍTULO DO DOWNSELL DA OFERTA PRINCIPAL]",
    subtitulo: "[SUBTÍTULO]",
    imagem: "",
    imagem_alt: "",
    preco_de: "[PREÇO DE]",
    preco_texto: "[TEXTO ANTES DO PREÇO]",
    preco: "00,00",
    preco_info: "[INFORMAÇÃO DO PAGAMENTO]",
    cta: "[TEXTO DO BOTÃO]",
    cta_sub: "",
    recusa: ""
  },
  "back-redirect": {
    checkout: "CHECKOUT_BACKREDIRECT_URL",
    recusa_vai_para: "",
    eyebrow: "[ETIQUETA DO BACK REDIRECT]",
    titulo: "[TÍTULO DO BACK REDIRECT]",
    subtitulo: "[SUBTÍTULO]",
    imagem: "",
    imagem_alt: "",
    preco_de: "[PREÇO DE]",
    preco_texto: "[TEXTO ANTES DO PREÇO]",
    preco: "00,00",
    preco_info: "[INFORMAÇÃO DO PAGAMENTO]",
    cta: "[TEXTO DO BOTÃO]",
    cta_sub: "",
    recusa: ""
  },
  obrigado: {
    titulo: "Bem-vinda à Cozinha do Bebê! 💛",
    texto: "Seu pedido foi confirmado. Em instantes você recebe no e-mail e no WhatsApp o acesso a tudo o que comprou. Separe um potinho e uma colher: a primeira receitinha já pode sair hoje."
  }
};
