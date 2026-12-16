/* Entregáveis dos order bumps: lista de receitas com busca e página da receita (#r-ID). */
(function(){
  var D=window.BUMP, app=document.getElementById("app"), q="";
  document.documentElement.style.setProperty("--cor",D.cor);
  document.title=D.titulo+" · Cozinha do Bebê";
  function esc(s){return String(s||"").replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
  function norm(s){return (s||"").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"")}
  function foto(r){return r.img?'<img src="'+esc(r.img)+'" alt="" loading="lazy" onerror="this.outerHTML=\''+esc(r.icon||"🍽️")+'\'">':esc(r.icon||"🍽️")}
  function rodape(){return '<p class="rodape">Dúvidas? <a href="mailto:centralcozinhadobebe@gmail.com">centralcozinhadobebe@gmail.com</a></p>'}
  function lista(){
    var n=norm(q), l=D.receitas.filter(function(r){return !n||norm(r.name+" "+r.ingredients.join(" ")).indexOf(n)>=0});
    app.innerHTML='<div class="hero"><img src="'+D.capa+'" alt=""><div><small>Seu bônus</small><h1>'+esc(D.titulo)+'</h1><p>'+esc(D.sub)+'</p></div></div>'+
      '<input class="busca" id="q" type="search" placeholder="Buscar receita ou ingrediente" value="'+esc(q)+'" autocomplete="off">'+
      '<p class="cont">'+l.length+' receita'+(l.length===1?'':'s')+'</p>'+
      '<div class="lista">'+(l.length?l.map(function(r){return '<button class="card" data-id="'+r.id+'"><div class="f">'+foto(r)+'</div><b>'+esc(r.name)+'</b><span>🕐 '+esc(r.time)+(r.ageRec?' · '+esc(r.ageRec.replace("A partir de ","+")):'')+'</span></button>'}).join(""):'<p class="vazio">Nenhuma receita encontrada.</p>')+'</div>'+rodape();
    var i=document.getElementById("q"); i.oninput=function(){q=this.value;var p=i.selectionStart;lista();var j=document.getElementById("q");j.focus();j.setSelectionRange(p,p)};
  }
  function receita(r){
    app.innerHTML='<button class="voltar" onclick="history.back()">← Voltar</button><article class="rec"><div class="rf">'+foto(r)+'</div><h1>'+esc(r.name)+'</h1>'+
      '<div class="meta">'+[r.ageRec&&"👶 "+r.ageRec,r.time&&"🕐 "+r.time,r.portions&&"🍽️ "+r.portions].filter(Boolean).map(function(x){return '<span>'+esc(x)+'</span>'}).join("")+'</div>'+
      '<h2>Ingredientes</h2><ul>'+r.ingredients.map(function(x){return '<li>'+esc(x)+'</li>'}).join("")+'</ul>'+
      '<h2>Modo de preparo</h2><ol>'+r.steps.map(function(x){return '<li>'+esc(x)+'</li>'}).join("")+'</ol>'+
      (r.tip?'<p class="nota dica">💡 <b>Dica da Lívia:</b> '+esc(r.tip)+'</p>':'')+(r.alerta?'<p class="nota alerta">⚠️ '+esc(r.alerta)+'</p>':'')+'</article>'+rodape();
    window.scrollTo(0,0);
  }
  function rota(){var m=location.hash.match(/^#r-(\d+)$/), r=m&&D.receitas.filter(function(x){return x.id==m[1]})[0]; if(r)receita(r); else lista();}
  app.addEventListener("click",function(e){var c=e.target.closest(".card");if(c)location.hash="r-"+c.getAttribute("data-id")});
  window.addEventListener("hashchange",rota); rota();
})();
