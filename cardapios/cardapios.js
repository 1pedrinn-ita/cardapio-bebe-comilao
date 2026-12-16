/* Entregável do Upsell 2 "365 Dias de Cardápios Prontos": cardápio dia a dia por idade, lista de compras da semana e trocas.
   Usa os dados do app (/app/dados.js e /app/plano.js). Rotas: #m-MES, #s-ID, #s-ID-feira, #s-ID-trocas, #r-ID */
(function(){
  var app=document.getElementById("app");
  var REC={}; RECIPES.forEach(function(r){REC[r.id]=r});
  var MESES=[]; PLANO.forEach(function(s){if(MESES.indexOf(s.mes)<0)MESES.push(s.mes)});
  var DIAS=["Segunda","Terça","Quarta","Quinta","Sexta","Sábado","Domingo"];
  var LS={get:function(k,d){try{var v=localStorage.getItem("cdb_card_"+k);return v?JSON.parse(v):d}catch(e){return d}},set:function(k,v){try{localStorage.setItem("cdb_card_"+k,JSON.stringify(v))}catch(e){}}};
  function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
  function foto(r){return r&&r.img?'<img src="'+esc(r.img)+'" alt="" loading="lazy" onerror="this.outerHTML=\''+esc(r.icon||"🍽️")+'\'">':esc((r&&r.icon)||"🍽️")}
  function nome(s){return s.charAt(0).toUpperCase()+s.slice(1)}
  function rodape(){return '<p class="rodape">Dúvidas? <a href="mailto:centralcozinhadobebe@gmail.com">centralcozinhadobebe@gmail.com</a></p>'}
  /* quanto oferecer: referência do Guia Alimentar para Crianças Brasileiras Menores de 2 Anos (Ministério da Saúde) */
  function quanto(m){
    var q=m<7?"2 a 3 colheres de sopa no total, aumentando aos poucos":m<9?"cerca de 2/3 de uma tigela de 250 ml":m<12?"cerca de 3/4 de uma tigela de 250 ml":"cerca de 1 tigela de 250 ml";
    return '<div class="box">🥣 <b>Quanto oferecer no almoço e no jantar nesta idade:</b> '+q+'. É uma referência do Guia Alimentar do Ministério da Saúde: respeite a fome e a saciedade do seu bebê, sem forçar.</div>';
  }
  function qtd(item,q){
    var u=(UNIDADES||{})[item]||"un"; if(u==="pitada"||u==="gota") return "ter em casa";
    var n=Math.ceil(q-0.01);
    if(u==="un") return n+(n>1?" unidades":" unidade"); if(u==="dente") return n+(n>1?" dentes":" dente");
    if(u==="fatia") return n+(n>1?" fatias":" fatia"); if(u==="maço") return n>1?n+" maços":"1 maço";
    var v=Math.max(5,Math.ceil(q/5)*5);
    if(u==="g") return v>=1000?(v/1000).toFixed(1).replace(".",",")+" kg":v+" g";
    if(u==="ml") return v>=1000?(v/1000).toFixed(1).replace(".",",")+" litro":v+" ml";
    return v+" "+u;
  }
  function inicio(m){
    var sem=PLANO.filter(function(s){return s.mes===m});
    app.innerHTML='<div class="hero"><img src="/bump/capas/cardapios.webp" alt=""><div><small>Seu acesso</small><h1>365 Dias de Cardápios Prontos</h1><p>'+PLANO.length+' semanas planejadas, do 6º mês aos 2 anos. Escolha a idade do seu bebê.</p></div></div>'+
      '<div class="pills">'+MESES.map(function(x){return '<button class="pill'+(x===m?' on':'')+'" data-m="'+x+'">'+esc(PLANO.filter(function(s){return s.mes===x})[0].mesNome)+'</button>'}).join("")+'</div>'+
      quanto(m)+
      '<div class="semanas">'+sem.map(function(s){
        return '<button class="sem" data-s="'+s.id+'"><span class="tira">'+s.dias.slice(0,4).map(function(d){return '<span>'+foto(REC[d.almoco||d.cafe])+'</span>'}).join("")+'</span><div><b>Semana '+s.n+'</b><small>'+s.refeicoes+' refeições por dia · '+esc(s.resumo)+'</small></div></button>'}).join("")+'</div>'+rodape();
  }
  function semana(s,aba){
    var rot={cafe:"Café da manhã",lancheManha:"Lanche da manhã",almoco:"Almoço",lancheTarde:s.refeicoes>=5?"Lanche da tarde":"Lanche",jantar:"Jantar"};
    function ref(r,rotulo,nota){ if(!r) return ""; return '<button class="ref" data-r="'+r.id+'"><span class="f">'+foto(r)+'</span><div><small>'+rotulo+'</small><b>'+esc(r.name)+'</b><span>🕐 '+esc(r.time)+(nota?' · '+nota:'')+'</span></div></button>'; }
    var corpo="";
    if(aba==="feira"){
      var tot={}, ordem=[];
      s.dias.forEach(function(d){Object.keys(d).forEach(function(k){var r=REC[d[k]]; if(r)(r.compra||[]).forEach(function(c){ if(!(c[0] in tot)){tot[c[0]]=0;ordem.push(c[0])} tot[c[0]]+=c[1]; })})});
      var feitos=LS.get("feira_"+s.id,[]);
      var grupos=Object.keys(GRUPOS).map(function(g){return {g:g,it:ordem.filter(function(i){return GRUPOS[g].indexOf(i)>=0}).sort(function(a,b){return a.localeCompare(b,"pt-BR")})}}).filter(function(x){return x.it.length});
      var fora=ordem.filter(function(i){return !Object.keys(GRUPOS).some(function(g){return GRUPOS[g].indexOf(i)>=0})}); if(fora.length) grupos.push({g:"Outros",it:fora});
      corpo='<div class="box">Quantidades somadas para a semana inteira. Confira o que já tem em casa. Carne, peixe e arroz estão em peso <b>cru</b>. Toque em um item para riscar.</div>'+
        '<button class="btn" id="zap">📤 Enviar a lista no WhatsApp</button>'+
        grupos.map(function(x){return '<div class="grupo"><h3>'+esc(x.g)+'</h3>'+x.it.map(function(i){return '<div class="item'+(feitos.indexOf(i)>=0?' ok':'')+'" data-i="'+esc(i)+'"><span class="ck">✓</span><span class="tx">'+esc(nome(i))+'</span><em>'+qtd(i,tot[i])+'</em></div>'}).join("")+'</div>'}).join("");
      app._lista=ordem.map(function(i){return "☐ "+nome(i)+" ("+qtd(i,tot[i])+")"}).join("\n");
    } else if(aba==="trocas"){
      var t=s.trocas||{};
      corpo='<div class="box">Se o bebê recusar ou faltar algum ingrediente, troque por uma destas opções da mesma refeição.</div>'+
        [["cafe","Café da manhã"],["lanche","Lanches"],["principal","Almoço e jantar"]].map(function(p){return (t[p[0]]||[]).length?'<div class="dia"><h3>'+p[1]+'</h3>'+t[p[0]].map(function(id){return ref(REC[id],"Troca","")}).join("")+'</div>':""}).join("")+
        (typeof SUBSTITUICOES!=="undefined"?'<div class="sec"><h2>Trocas de ingredientes</h2><ul>'+SUBSTITUICOES.map(function(x){return '<li><b>'+esc(x[0])+':</b> '+esc(x[1])+'</li>'}).join("")+'</ul></div>':"");
    } else {
      corpo=(s.nota?'<div class="box">'+esc(s.nota)+'</div>':'')+quanto(s.mes)+s.dias.map(function(d,i){
        return '<div class="dia"><h3>'+DIAS[i]+'</h3>'+(MEAL_ORDER||Object.keys(rot)).filter(function(m){return d[m]!=null}).map(function(m){return ref(REC[d[m]],rot[m],m==="jantar"&&s.repete?"almoço de ontem, é só aquecer":"")}).join("")+'</div>'}).join("");
    }
    app.innerHTML='<button class="voltar" data-voltar="m-'+s.mes+'">← '+esc(s.mesNome)+'</button><div class="hero"><div><small>'+esc(s.mesNome)+'</small><h1>Semana '+s.n+'</h1><p>'+s.refeicoes+' refeições por dia · '+esc(s.resumo)+'</p></div></div>'+
      '<div class="abas">'+[["","📋 Cardápio"],["feira","🛒 Lista"],["trocas","🔁 Trocas"]].map(function(a){return '<button class="'+((aba||"")===a[0]?'on':'')+'" data-aba="'+a[0]+'">'+a[1]+'</button>'}).join("")+'</div>'+corpo+rodape();
  }
  function receita(r){
    app.innerHTML='<button class="voltar" onclick="history.back()">← Voltar</button><article class="rec"><div class="rf">'+foto(r)+'</div><h1>'+esc(r.name)+'</h1>'+
      '<div class="meta">'+[r.ageRec&&"👶 "+r.ageRec,r.time&&"🕐 "+r.time,r.portions&&"🍽️ "+r.portions].filter(Boolean).map(function(x){return '<span>'+esc(x)+'</span>'}).join("")+'</div>'+
      '<h2>Ingredientes</h2><ul>'+(r.ingredients||[]).map(function(x){return '<li>'+esc(x)+'</li>'}).join("")+'</ul>'+
      '<h2>Modo de preparo</h2><ol>'+(r.steps||[]).map(function(x){return '<li>'+esc(x)+'</li>'}).join("")+'</ol>'+
      (r.tip?'<p class="nota dica">💡 <b>Dica da Lívia:</b> '+esc(r.tip)+'</p>':'')+(r.alerta?'<p class="nota alerta">⚠️ '+esc(r.alerta)+'</p>':'')+'</article>'+rodape();
  }
  function rota(){
    var h=location.hash.slice(1), m;
    if((m=h.match(/^r-(\d+)$/))&&REC[m[1]]) receita(REC[m[1]]);
    else if((m=h.match(/^s-(\d+)(?:-(feira|trocas))?$/))){ var s=PLANO.filter(function(x){return String(x.id)===m[1]})[0]; if(s){LS.set("mes",s.mes); semana(s,m[2]||"");} else inicio(LS.get("mes",MESES[0])); }
    else if((m=h.match(/^m-(\d+)$/))&&MESES.indexOf(+m[1])>=0){ LS.set("mes",+m[1]); inicio(+m[1]); }
    else { var g=LS.get("mes",MESES[0]); inicio(MESES.indexOf(g)>=0?g:MESES[0]); }
    window.scrollTo(0,0);
  }
  app.addEventListener("click",function(e){
    var t=e.target.closest("[data-m],[data-s],[data-r],[data-aba],[data-i],[data-voltar],#zap"); if(!t) return;
    if(t.id==="zap"){ var txt="🛒 Lista de compras da semana\n\n"+app._lista; location.href="https://wa.me/?text="+encodeURIComponent(txt); return; }
    if(t.hasAttribute("data-m")) location.hash="m-"+t.getAttribute("data-m");
    else if(t.hasAttribute("data-s")) location.hash="s-"+t.getAttribute("data-s");
    else if(t.hasAttribute("data-r")) location.hash="r-"+t.getAttribute("data-r");
    else if(t.hasAttribute("data-voltar")) location.hash=t.getAttribute("data-voltar");
    else if(t.hasAttribute("data-aba")){ var id=location.hash.match(/^#s-(\d+)/)[1]; location.replace("#s-"+id+(t.getAttribute("data-aba")?"-"+t.getAttribute("data-aba"):"")); }
    else if(t.hasAttribute("data-i")){ var sid=location.hash.match(/^#s-(\d+)/)[1], i=t.getAttribute("data-i"), l=LS.get("feira_"+sid,[]), k=l.indexOf(i); if(k>=0)l.splice(k,1); else l.push(i); LS.set("feira_"+sid,l); t.classList.toggle("ok"); }
  });
  window.addEventListener("hashchange",rota); rota();
})();
