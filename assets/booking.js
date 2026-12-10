/* WebGlow Studio · demo "Zakaži fotografisanje" (vrsta događaja, kalendar, napomena). Sve je samo za prikaz: ništa se ne šalje i ne čuva. */
(function(){
  var C = window.BOOK_CFG || {};
  var D = C.types || [];
  var P = C.packages || [];
  var MONTHS=["Januar","Februar","Mart","April","Maj","Jun","Jul","Avgust","Septembar","Oktobar","Novembar","Decembar"];
  var DOW=["Pon","Uto","Sre","Čet","Pet","Sub","Ned"];
  var DAYN=["nedelja","ponedeljak","utorak","sreda","četvrtak","petak","subota"];
  var MON_GEN=["januara","februara","marta","aprila","maja","juna","jula","avgusta","septembra","oktobra","novembra","decembra"];
  var IC={
    cal:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15" rx="3"/><path d="M3.5 10h17M8 3v4M16 3v4"/></svg>',
    ok:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>'
  };
  var $=function(s,r){return (r||document).querySelector(s)};
  var el=function(t,c,h){var e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e};
  var pad=function(n){return n<10?"0"+n:""+n};
  var ymd=function(d){return d.getFullYear()+"-"+pad(d.getMonth()+1)+"-"+pad(d.getDate())};
  function hash(s){var h=2166136261;for(var i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return (h>>>0)}

  var st={step:1,doc:null,pkg:null,date:null,time:null,view:null};
  var today=new Date();today.setHours(0,0,0,0);
  st.view=new Date(today.getFullYear(),today.getMonth(),1);
  var root=el("div","bk");root.setAttribute("aria-labelledby","bk-t");
  root.innerHTML='<div class="bk-box" tabindex="-1">'+
   '<div class="bk-top"><div><span class="bk-demo">Demo</span><h3 id="bk-t">Zakaži fotografisanje</h3></div></div>'+
   '<div class="bk-dots" aria-hidden="true"><i></i><i></i><i></i></div>'+
   '<div class="bk-body"></div></div>';
  document.getElementById(C.mount||'bk-mount').appendChild(root);
  var body=$(".bk-body",root),dots=root.querySelectorAll(".bk-dots i");

  function isClosed(d){return (C.closed||[0]).indexOf(d.getDay())>-1}
  function dots_(){for(var i=0;i<3;i++)dots[i].className=i<Math.min(st.step,3)?"on":""}
  function render(){dots_();if(st.step===1)step1();else if(st.step===2)step2();else step3()}
  function note(){return '<p class="bk-note">Ovo je demo prikaz kako bi zakazivanje izgledalo na vašem sajtu. Ništa se ne šalje i ne čuva.</p>'}
  function docName(){var d=D[st.doc];return d?d.n:""}
  function pkgName(){return st.pkg!=null&&P[st.pkg]?" · "+P[st.pkg]:""}
  function step1(){
    var h=note();
    if(D.length){
      h+='<p class="bk-l" id="bk-dl">1 · Vrsta događaja</p><div class="bk-docs" role="radiogroup" aria-labelledby="bk-dl">'+D.map(function(d,i){
        var on=st.doc===i;
        return '<button type="button" class="bk-doc'+(on?" sel":"")+'" role="radio" aria-checked="'+(on?"true":"false")+'" data-doc="'+i+'"><span class="bk-dn"><b>'+d.n+'</b></span><span class="bk-ck" aria-hidden="true">'+IC.ok+'</span></button>';
      }).join("")+'</div>';
    }
    if(P.length){
      h+='<label class="bk-pk" for="bk-pkg"><span>Foto paket <small>(nije obavezno)</small></span><select id="bk-pkg" data-pkg><option value="">Nisam siguran/na, dogovorićemo se</option>'+P.map(function(p,i){return '<option value="'+i+'"'+(st.pkg===i?" selected":"")+'>'+p+'</option>'}).join("")+'</select></label>';
    }
    h+='<p class="bk-l">'+(D.length?"2":"1")+' · Izaberite datum</p>';
    h+='<div class="bk-cal"><div class="bk-cal-h"><button type="button" class="bk-nav" data-nav="-1" aria-label="Prethodni mesec">‹</button><b>'+MONTHS[st.view.getMonth()]+' '+st.view.getFullYear()+'</b><button type="button" class="bk-nav" data-nav="1" aria-label="Sledeći mesec">›</button></div>';
    h+='<div class="bk-g">'+DOW.map(function(d){return '<span class="bk-dw">'+d+'</span>'}).join("");
    var first=new Date(st.view.getFullYear(),st.view.getMonth(),1),lead=(first.getDay()+6)%7,dim=new Date(st.view.getFullYear(),st.view.getMonth()+1,0).getDate();
    var max=new Date(today);max.setDate(max.getDate()+75);
    for(var i=0;i<lead;i++)h+='<span></span>';
    for(var d=1;d<=dim;d++){
      var dt=new Date(st.view.getFullYear(),st.view.getMonth(),d),dis=dt<today||dt>max||isClosed(dt),sel=st.date&&ymd(st.date)===ymd(dt),isT=ymd(dt)===ymd(today);
      h+='<button type="button" class="bk-d'+(sel?" sel":"")+(isT?" today":"")+'" data-d="'+ymd(dt)+'"'+(dis?" disabled":"")+' aria-label="'+d+'. '+MON_GEN[dt.getMonth()]+(dis?", nedostupno":"")+'"'+(sel?' aria-pressed="true"':"")+'>'+d+'</button>';
    }
    h+='</div></div>';
    var ready=st.date&&(!D.length||st.doc!=null);
    h+='<div class="bk-act"><span class="bk-hint">'+(ready?"":(D.length&&st.doc==null?"Izaberite vrstu događaja i datum":"Izaberite datum"))+'</span><button type="button" class="bk-go" data-next'+(ready?"":" disabled")+'>Dalje</button></div>';
    body.innerHTML=h;
  }
  function step2(){
    var sum=(st.doc!=null?docName()+" · ":"")+DAYN[st.date.getDay()]+", "+st.date.getDate()+". "+MON_GEN[st.date.getMonth()]+pkgName();
    body.innerHTML=note()+'<div class="bk-sum">'+IC.cal+'<span>'+sum+'</span></div>'+
     '<form class="bk-f" novalidate><label>Napomena <small>(nije obavezno)</small><textarea name="m" rows="3" maxlength="400" placeholder="Lokacija, broj gostiju, želje…"></textarea></label>'+
     '<label>Ime i prezime<input name="n" autocomplete="name" placeholder="npr. Marija Marković" maxlength="60"><em class="err" data-e="n"></em></label>'+
     '<label>Telefon<input name="p" type="tel" inputmode="tel" autocomplete="tel" placeholder="06x xxx xxxx" maxlength="24"><em class="err" data-e="p"></em></label>'+
     '<div class="bk-act"><button type="button" class="bk-back" data-back>Nazad</button><button class="bk-go" type="submit">Pošalji upit</button></div></form>';
    var f=$(".bk-f",body);
    f.addEventListener("submit",function(e){
      e.preventDefault();var n=f.n.value.trim(),p=f.p.value.trim(),ok=true;
      $('[data-e="n"]',f).textContent="";$('[data-e="p"]',f).textContent="";
      if(n.length<2){$('[data-e="n"]',f).textContent="Upišite ime.";ok=false}
      if(p.replace(/\D/g,"").length<6){$('[data-e="p"]',f).textContent="Upišite ispravan broj telefona.";ok=false}
      if(!ok)return;st.name=n;st.phone=p;st.msg=f.m.value.trim();st.step=3;render();
    });
  }
  function step3(){
    var sum=(st.doc!=null?docName()+" · ":"")+DAYN[st.date.getDay()]+", "+st.date.getDate()+". "+MON_GEN[st.date.getMonth()]+" "+st.date.getFullYear()+"."+pkgName();
    var nm=st.name.replace(/[<>&"]/g,"");
    body.innerHTML='<div class="bk-done"><span class="bk-ok">'+IC.ok+'</span><h3>Upit je (kao) poslat!</h3><p class="bk-who">'+nm+', hvala! Vaš izbor: <b>'+sum+'</b></p>'+
     '<div class="bk-demobox"><b>Ovo je samo demo.</b> Fotografisanje nije zakazano i nijedna poruka nije poslata. Na pravom sajtu ovde bi stigla potvrda, a fotograf bi dobio obaveštenje sa vašom napomenom.</div>'+
     '<div class="bk-act"><button type="button" class="bk-go" data-again>Zakaži novo fotografisanje</button></div></div>';
  }
  root.addEventListener("change",function(e){if(e.target&&"pkg" in e.target.dataset){st.pkg=e.target.value===""?null:+e.target.value}});
  window.NB_BOOK={setPackage:function(i){st.pkg=i;if(st.step===3){st.step=1}render()}};
  root.addEventListener("click",function(e){
    var t=e.target.closest("button");if(!t)return;
    if("doc" in t.dataset){st.doc=+t.dataset.doc;render();var dd=$('.bk-doc[data-doc="'+st.doc+'"]',body);if(dd)dd.focus({preventScroll:true})}
    else if(t.dataset.nav){var v=new Date(st.view.getFullYear(),st.view.getMonth()+ +t.dataset.nav,1),a=new Date(today.getFullYear(),today.getMonth(),1),z=new Date(today.getFullYear(),today.getMonth()+2,1);if(v>=a&&v<=z){st.view=v;render()}}
    else if(t.dataset.d){var p=t.dataset.d.split("-");st.date=new Date(+p[0],+p[1]-1,+p[2]);render()}
        else if("next" in t.dataset){st.step=2;render()}
    else if("back" in t.dataset){st.step=1;render()}
    else if("again" in t.dataset){st.step=1;st.date=null;st.doc=null;st.pkg=null;render()}
  });
  render();
  /* DM dugme se sakriva dok bi prekrivalo panel za zakazivanje */
  var dm=document.querySelector('.fabs')||document.querySelector('.dm');
  if(dm&&'IntersectionObserver' in window){
    new IntersectionObserver(function(es){es.forEach(function(e){dm.classList.toggle('hide-bk',e.isIntersecting)})},{rootMargin:'-76% 0px 0px -62%'}).observe(root);
  }
})();
