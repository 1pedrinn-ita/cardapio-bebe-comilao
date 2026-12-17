/* =====================================================================
   FUNIL COZINHA DO BEBÊ: único arquivo a editar quando os checkouts da
   Zuptos existirem. Cole cada link entre as aspas.
   Enquanto um link estiver vazio, o botão dele fica parado (não abre
   página quebrada) e avisa no Console qual placeholder falta.
   ===================================================================== */

window.FUNIL_CHECKOUTS = {
  CHECKOUT_FRONT_DOWNSELL_URL: "", // /downsell
  CHECKOUT_UPSELL1_URL: "https://app.zuptos.com.br/checkout/100202a7589b0a32",        // /upsell1 (botões "Quero", R$ 17,90)
  CHECKOUT_DOWNSELL1_URL: "https://app.zuptos.com.br/checkout/9e6529407d01dc31",      // downsell que abre dentro do /upsell1 (R$ 12,90)
  CHECKOUT_UPSELL2_URL: "https://app.zuptos.com.br/checkout/65629574542cf4e0",        // /upsell2 (R$ 11,90)
  CHECKOUT_DOWNSELL2_URL: "https://app.zuptos.com.br/checkout/2881eaa5dd84a2d2",      // downsell que abre dentro do /upsell2 (R$ 6,90)
  CHECKOUT_UPSELL3_URL: "https://app.zuptos.com.br/checkout/1ea918e82a598ca6",        // /upsell3 (R$ 14,90)
  CHECKOUT_DOWNSELL3_URL: "https://app.zuptos.com.br/checkout/d6df48df0620c680",      // downsell que abre dentro do /upsell3 (R$ 9,90)
  CHECKOUT_BACKREDIRECT_URL: "",   // /back-redirect
  CHECKOUT_BASICO_URL: "https://app.zuptos.com.br/checkout/197ce5fb7cbea90c",            // index.html: Plano Básico (R$ 14,90)
  CHECKOUT_COMPLETO_URL: "https://app.zuptos.com.br/checkout/2092e2db7832bfc9",          // index.html: Plano Completo (R$ 27,90)
  CHECKOUT_COMPLETO_DESCONTO_URL: "https://app.zuptos.com.br/checkout/49de4db65686e21d"  // index.html: modal de upgrade (R$ 19,90)
};

/* Preços do Upsell 2 e do Upsell 3, no formato "37,90".
   Vazio = a página mostra "00,00" e esconde o cálculo de valor por dia/semana. */
window.FUNIL_PRECOS = {
  UPSELL2_PRICE: "11,90",
  UPSELL3_PRICE: "14,90"
};

/* Para onde vai o "NÃO, QUERO CONTINUAR" de cada upsell. */
window.FUNIL_PASSOS = {
  NEXT_STEP_URL: "/upsell3",  // saída do Upsell 2
  THANKYOU_URL: "/obrigado"   // saída do Upsell 3
};

/* Conteúdo das páginas em modelo (Downsells 1, 2 e 3, downsell, back redirect, obrigado). Troque os textos entre colchetes.
   Campo vazio ("") = o bloco some da página.
   checkout: qual link acima o botão usa.
   recusa_vai_para: para onde vai o "Não, obrigado" (vazio = sem link de recusa). */
window.FUNIL_OFERTAS = {
  downsell1: {
    checkout: "CHECKOUT_DOWNSELL1_URL",
    recusa_vai_para: "/upsell2",
    eyebrow: "Espera! Condição única, só nesta tela",
    titulo: "Leve as receitas em vídeo por menos",
    subtitulo: "As mesmas 120 receitas em vídeo, passo a passo com a Lívia. Esse valor não aparece de novo.",
    imagem: "/upsell1/mockup.webp",
    imagem_alt: "Cozinha do Bebê em Vídeo no celular",
    preco_de: "R$ 17,90",
    preco_texto: "Em vez de R$ 17,90, hoje você leva por:",
    preco: "12,90",
    preco_info: "pagamento único · acesso para sempre",
    cta: "SIM, QUERO POR R$ 12,90",
    cta_sub: "30 dias de garantia",
    recusa: "Não, obrigada. Quero continuar sem os vídeos"
  },
  downsell2: {
    checkout: "CHECKOUT_DOWNSELL2_URL",
    recusa_vai_para: "/upsell3",
    eyebrow: "Espera! Condição única, só nesta tela",
    titulo: "Seu ano de cardápios por menos",
    subtitulo: "Os mesmos 365 Dias de Cardápios Prontos, com a lista de compras da semana. Esse valor não aparece de novo.",
    imagem: "/upsell2/mockup.webp",
    imagem_alt: "365 Dias de Cardápios Prontos no celular",
    preco_de: "R$ 11,90",
    preco_texto: "Em vez de R$ 11,90, hoje você leva por:",
    preco: "6,90",
    preco_info: "pagamento único · acesso para sempre",
    cta: "SIM, QUERO POR R$ 6,90",
    cta_sub: "30 dias de garantia",
    recusa: "Não, obrigada. Vou montar os cardápios sozinha"
  },
  downsell3: {
    checkout: "CHECKOUT_DOWNSELL3_URL",
    recusa_vai_para: "/obrigado",
    eyebrow: "Espera! Última condição do seu pedido",
    titulo: "O Método Congela & Pronto por menos",
    subtitulo: "O mesmo método para cozinhar uma vez por semana, com a validade de cada preparo. Esse valor não aparece de novo.",
    imagem: "/upsell3/mockup.webp",
    imagem_alt: "Método Congela & Pronto no celular",
    preco_de: "R$ 14,90",
    preco_texto: "Em vez de R$ 14,90, hoje você leva por:",
    preco: "9,90",
    preco_info: "pagamento único · acesso para sempre",
    cta: "SIM, QUERO POR R$ 9,90",
    cta_sub: "30 dias de garantia",
    recusa: "Não, obrigada. Quero finalizar meu pedido"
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
