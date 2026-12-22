/* アクセス計測（Google アナリティクス）。入力した内容・診断の結果・共有文は送らない。 */
(function(){
  "use strict";
  if(location.hostname!=="tools.ozaken.blog")return;
  var ID="G-BJDBVS01P8",w=window,d=document,native=history.replaceState.bind(history);
  /* 結果つきURL（?t= ?a= ?c=）への書き換えを、計測に拾わせない */
  w.quietReplace=function(s,t,u){native(s,t,u)};
  /* URLは、集客の目印（utm_）だけ残して送る */
  function clean(u){
    try{
      var x=new URL(u,location.href),k=new URLSearchParams();
      x.searchParams.forEach(function(v,n){if(/^(utm_[a-z_]+|gclid)$/.test(n))k.set(n,v)});
      x.search=k.toString();x.hash="";return x.href;
    }catch(e){return location.origin+location.pathname}
  }
  w.dataLayer=w.dataLayer||[];
  function gtag(){w.dataLayer.push(arguments)}
  w.gtag=w.gtag||gtag;
  var ref=d.referrer,conf={page_location:clean(location.href)};
  if(ref.indexOf(location.origin+"/")===0)conf.page_referrer=clean(ref);
  w.gtag("js",new Date());
  w.gtag("config",ID,conf);
  var tool=location.pathname.replace(/index\.html$/,"").replace(/^\/|\/$/g,"")||"top";
  function send(n,p){p=p||{};p.tool=tool;w.gtag("event",n,p)}
  /* 最初に操作したときだけ1回。何を選んだかは送らない */
  var used=false;
  function use(){if(!used){used=true;send("tool_start")}}
  d.addEventListener("change",use,true);
  d.addEventListener("input",use,true);
  w.addEventListener("click",function(e){
    var t=e.target&&e.target.closest?e.target:null;if(!t)return;
    var a=t.closest("a[href]");
    if(!a){if(t.closest("main button,section button,form button"))use();return}
    var u;try{u=new URL(a.href)}catch(x){return}
    if(u.hostname==="ozaken.blog"){
      if(u.searchParams.has("p")||/^\/20\d\d\//.test(u.pathname))send("tool_to_article",{link_url:u.origin+u.pathname+(u.searchParams.has("p")?"?p="+u.searchParams.get("p"):"")+u.hash});
      return;
    }
    /* 共有リンクには結果の文が入るので、自動計測に渡さず自分で開く */
    if(/^https?:$/.test(u.protocol)&&u.hostname!==location.hostname&&u.search&&/(^|\.)(x|twitter)\.com$/.test(u.hostname)){
      e.preventDefault();e.stopImmediatePropagation();
      send("tool_share",{method:"x"});
      w.open(a.href,"_blank","noopener");
    }
  },true);
  var s=d.createElement("script");s.async=true;s.src="https://www.googletagmanager.com/gtag/js?id="+ID;d.head.appendChild(s);
})();
