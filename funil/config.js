/* =====================================================================
   FUNIL BEBÊ COMILÃO: único arquivo a editar quando os checkouts da
   Zuptos existirem. Cole cada link entre as aspas.
   Enquanto um link estiver vazio, o botão dele fica parado (não abre
   página quebrada) e avisa no Console qual placeholder falta.
   ===================================================================== */

window.FUNIL_CHECKOUTS = {
  CHECKOUT_FRONT_URL: "",          // Oferta principal (index.html)
  CHECKOUT_FRONT_DOWNSELL_URL: "", // /downsell/
  CHECKOUT_UPSELL1_URL: "",        // /upsell1/ (botões "Quero")
  CHECKOUT_DOWNSELL1_URL: "",      // downsell que abre dentro do /upsell1/
  CHECKOUT_UPSELL2_URL: "",        // /upsell2/
  CHECKOUT_UPSELL3_URL: "",        // /upsell3/
  CHECKOUT_BACKREDIRECT_URL: "",   // /back-redirect/
  CHECKOUT_BASICO_URL: "",            // /planos/ (Plano Básico, R$ 14,90)
  CHECKOUT_COMPLETO_URL: "",          // /planos/ (Plano Completo, R$ 27,90)
  CHECKOUT_COMPLETO_DESCONTO_URL: ""  // /planos/ (upgrade do modal, R$ 19,90)
};

/* Conteúdo das páginas novas. Troque os textos entre colchetes.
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
  upsell2: {
    checkout: "CHECKOUT_UPSELL2_URL",
    recusa_vai_para: "/upsell3/",
    eyebrow: "[ETIQUETA DO UPSELL 2]",
    titulo: "[TÍTULO DO UPSELL 2]",
    subtitulo: "[SUBTÍTULO DO UPSELL 2]",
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
  upsell3: {
    checkout: "CHECKOUT_UPSELL3_URL",
    recusa_vai_para: "/obrigado/",
    eyebrow: "[ETIQUETA DO UPSELL 3]",
    titulo: "[TÍTULO DO UPSELL 3]",
    subtitulo: "[SUBTÍTULO DO UPSELL 3]",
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
    titulo: "[TÍTULO DA PÁGINA DE OBRIGADO]",
    texto: "[TEXTO DA PÁGINA DE OBRIGADO]"
  }
};
