// Ana ekran: kart büyüyüp sayfa olur, sayfa küçülüp kartına döner.
const kok=document.documentElement,$=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)];
const ev=$('.ev'),AZ=matchMedia('(prefers-reduced-motion: reduce)'),EG='cubic-bezier(.22,1,.3,1)',BAS=document.title;
// İngilizce sayfa bir klasör içeride durur; adres çubuğundaki adları da kendi dilindedir
const KO=kok.dataset.kok||'';
let acik=null,iter=0;

const kaynak=id=>{const a=$(`[data-ac=${id}]`,ev);return a.closest('.kart')||$('img',a)||a};
const olc=el=>{const r=el.getBoundingClientRect(),b=parseFloat(getComputedStyle(el).borderTopLeftRadius)||0,y=getComputedStyle(el).borderTopLeftRadius.includes('%')?r.width/2:b;return{x:r.left,y:r.top,w:r.width,h:r.height,r:y}};
const kes=r=>`inset(${r.y}px ${innerWidth-r.x-r.w}px ${innerHeight-r.y-r.h}px ${r.x}px round ${r.r}px)`;
const kucuk=r=>{const s=Math.max(r.w/innerWidth,r.h/innerHeight);return`translate(${r.x+r.w/2-innerWidth/2}px,${r.y+r.h/2-innerHeight/2}px) scale(${s})`};
// köşe yuvarlaklığı yol boyunca kalır, yalnızca ekranın kenarında sıfırlanır
const yol=(r,t,offset)=>{const m=(a,b)=>a+(b-a)*t,s=Math.max(22,Math.min(40,r.r));return{offset,clipPath:`inset(${m(r.y,0)}px ${m(innerWidth-r.x-r.w,0)}px ${m(innerHeight-r.y-r.h,0)}px ${m(r.x,0)}px round ${s}px)`}};
// bulunduğu halden hedefe gider; ortasında yön değişse de sıçramaz
function git(el,hedef,ms,ilk,ara){const c=getComputedStyle(el),b={};for(const k in hedef)b[k]=ilk&&k in ilk?ilk[k]:c[k];el.getAnimations().forEach(a=>a.id==='g'&&a.cancel());const a=el.animate(ara?[b,ara,hedef]:[b,hedef],{duration:ms,easing:EG,fill:'both'});a.id='g';return a}
// açılırken kartın kendisi büyüyüp sayfaya karışır, kapanırken sayfa yeniden o karta döner
const alan=el=>{const m=/inset\(([^)]*?)(?: round|\))/.exec(getComputedStyle(el).clipPath),[u=0,g=u,b=u,l=g]=(m?m[1].trim().split(/\s+/):[]).map(parseFloat);return{x:l,y:u,w:innerWidth-l-g}};
const suretSil=a=>{$$(':scope>.suret',a).forEach(s=>s.remove());for(const f of $$('.foto',a))f.style.visibility=''};
function suret(a,el,r,ters){
  const onceki=$(':scope>.suret',a)?.getBoundingClientRect(),foto=el.matches('.dok img')&&$('.foto',a),h=foto&&(ters&&onceki||foto.getBoundingClientRect());suretSil(a);
  const o=el.closest('.oge'),k=el.cloneNode(true),s=o?o.cloneNode(false):k,sure=ters?460:620;
  if(o){k.style.height='100%';s.append(k);const g={boxShadow:getComputedStyle(el).boxShadow},yok={boxShadow:'none'};k.animate(ters?[yok,g]:[g,yok],{duration:ters?220:90,delay:ters?240:0,fill:'both'})}
  s.classList.add('suret');s.setAttribute('aria-hidden','true');s.inert=true;s.style.width=r.w+'px';s.style.height=r.h+'px';a.append(s);
  const yer=(x,y,w)=>({transform:`translate(${x}px,${y}px) scale(${w/r.w})`}),kart=yer(r.x,r.y,r.w);
  // çubuktaki fotoğraf cümledeki yerine uçar, büyümez
  if(foto){foto.style.visibility='hidden';s.classList.add('yuz');const c=yer(h.left,h.top,h.width);s.animate(ters?[c,kart]:[kart,c],{duration:sure,easing:EG,fill:'both'});return}
  const c=ters?alan(a):null,tam=ters?yer(c.x,c.y,c.w):yer(0,0,innerWidth);
  s.animate(ters?[tam,kart]:[kart,tam],{duration:sure,easing:EG,fill:'both'});
  s.animate(ters?[{opacity:0},{opacity:1}]:[{opacity:1},{opacity:0}],ters?{duration:140,delay:80,easing:'ease-out',fill:'both'}:{duration:170,easing:'ease-in',fill:'both'})}
const temizle=(...e)=>e.forEach(x=>x.getAnimations().forEach(a=>a.id==='g'&&a.cancel()));

function ac(id,{nereden,hemen}={}){
  const a=document.getElementById(id);if(!a||a===acik?.a)return;
  const eski=acik?.a,el=nereden||kaynak(id),r=olc(el),n=++iter,kay=$('.kay',a);
  if(kapanan)bitir();
  for(const b of $$('.app'))if(b!==a&&b!==eski)b.hidden=true;
  a.style.zIndex=eski?6:5;if(eski)eski.style.zIndex=5;temizle(a,kay,...$$('.kapa,.cubuk',a));a.hidden=false;kay.scrollTop=0;ev.inert=true;kok.classList.add('acik');acik={a,r};serit();
  document.title=a.dataset.baslik+' · Emre Gemici';
  const son=()=>{if(n!==iter)return;kok.dataset.dolu=id;temizle(a,kay,ev);suretSil(a);if(eski)eski.hidden=true;a.style.zIndex=''};
  if(eski)eski.inert=true;a.inert=false;
  $('h1',a).focus({preventScroll:true});
  if(hemen){son();return}
  if(AZ.matches){git(a,{opacity:1},160,{opacity:0}).finished.then(son,()=>{});return}
  if(eski){degis(eski,a,1,son);return}
  git(a,{clipPath:'inset(0px 0px 0px 0px round 0px)'},620,{clipPath:kes(r)},yol(r,.93,.93)).finished.then(son,()=>{});
  suret(a,el,r);
  git(kay,{transform:'none'},620,{transform:kucuk(r)});
  // sayfanın yazıları kartınkiler silinirken gelir; iki metin üst üste okunmaz
  kay.animate([{opacity:0},{opacity:1}],{duration:280,delay:130,easing:'ease-out',fill:'backwards'});
  // düğmeler sayfa yerine otururken belirir
  for(const d of $$('.kapa,.cubuk',a))d.animate([{opacity:0},{opacity:1}],{duration:320,delay:260,easing:'ease-out',fill:'backwards'});
  git(ev,{transform:'scale(.94)'},620,{transform:'none'});
}
// sayfadan sayfaya: zemin ve düğmeler yerinde kalır, yalnızca yazılar yer değiştirir
function degis(eski,yeni,yon,son){const k=$('.kay',yeni);yeni.style.zIndex=6;eski.style.zIndex=5;
  git($('.kay',eski),{opacity:0},130,{opacity:1});yeni.animate([{opacity:0},{opacity:0}],{duration:130});
  git(k,{opacity:1,transform:'none'},420,{opacity:0,transform:`translateY(${yon*16}px)`});k.getAnimations().find(x=>x.id==='g').effect.updateTiming({delay:130});
  k.getAnimations().find(x=>x.id==='g').finished.then(()=>{son();temizle($('.kay',eski))},()=>{})}
// telefonda saatin arkasındaki şerit açık sayfanın rengini alır
function serit(){$('meta[name=theme-color]').content=acik?.a.id==='appgeode'?'#0C1226':kok.dataset.tema==='koyu'?'#0A0C1E':'#ffffff'}
let kapanan=null;
// geri tuşu bir önceki sayfaya dönüyorsa o sayfa altta hazır bekler, yazılar geri kayar
function geriDon(id){
  const{a}=acik,alt=document.getElementById(id),n=++iter,kay=$('.kay',a);
  temizle(alt,$('.kay',alt));alt.hidden=false;alt.inert=false;alt.style.zIndex=5;a.style.zIndex=6;a.inert=true;
  acik={a:alt,r:olc(kaynak(id))};serit();document.title=alt.dataset.baslik+' · Emre Gemici';$('h1',alt).focus({preventScroll:true});
  const son=()=>{if(n===iter){kok.dataset.dolu=id;temizle($('.kay',alt))}a.hidden=true;a.style.zIndex=alt.style.zIndex='';temizle(a,kay);suretSil(a)};
  if(AZ.matches){son();return}
  degis(a,alt,-1,son);
}
// kapanırken önce sayfanın yazıları çekilir
const cekil=(kay,r,duz)=>{const o=getComputedStyle(kay).opacity;git(kay,{transform:kucuk(r)},460,duz?{transform:'none'}:null);kay.animate([{opacity:o},{opacity:0}],{duration:120,easing:'ease-out',fill:'both',id:'g'})};
function bitir(){const k=kapanan;if(!k)return;kapanan=null;k.hidden=true;suretSil(k);temizle(k,$('.kay',k),ev,...$$('.kapa,.cubuk',k))}
function kapat(){
  if(!acik)return;const{a,r:r0}=acik,kay=$('.kay',a),n=++iter,yolda=a.getAnimations().some(x=>x.id==='g');
  if(!$('.buyuk').hidden)fotoKapat(true);
  for(const b of $$('.app'))if(b!==a){b.hidden=true;b.style.zIndex='';temizle(b,$('.kay',b))}
  a.style.zIndex='';delete kok.dataset.dolu;acik=null;kapanan=a;serit();document.title=BAS;ev.inert=false;kok.classList.remove('acik');
  const el=kaynak(a.id),r=yolda?r0:olc(el);
  (el.closest('.oge')?$('.tam',el.closest('.oge')):el.closest('a')).focus({preventScroll:true,focusVisible:false});
  const son=()=>{if(n===iter||kapanan===a)bitir()};
  if(AZ.matches){git(a,{opacity:0},140).finished.then(son,()=>{});return}
  suret(a,el,r,true);
  git(a,{clipPath:kes(r)},460,yolda?null:{clipPath:'inset(0px 0px 0px 0px round 0px)'},yolda?undefined:yol(r,.95,.05)).finished.then(son,()=>{});
  for(const d of $$('.kapa,.cubuk',a))git(d,{opacity:0},130);
  cekil(kay,r,!yolda);
  git(ev,{transform:'none'},460,yolda?null:{transform:'scale(.94)'});
}
// adres çubuğu ve geri tuşu
const kimlik=()=>{const h=decodeURIComponent(location.hash.slice(1));return h&&$$('.app').find(a=>(a.dataset.ad||a.id)===h)?.id||null};
let derin=0;
document.addEventListener('click',e=>{const l=e.target.closest('[data-ac]');if(!l||e.metaKey||e.ctrlKey||e.shiftKey)return;e.preventDefault();derin++;history.pushState({derin},'',l.hash);ac(l.dataset.ac,acik?{nereden:l}:{})});
function eve(){if(!acik)return;const d=derin;kapat();if(d===1)history.back();else{derin=0;history.pushState({derin:0},'',location.pathname+location.search)}}
addEventListener('popstate',e=>{const d=derin;derin=e.state?.derin||0;const id=kimlik();if(!id)kapat();else if(acik&&derin<d&&acik.a.id!==id)geriDon(id);else ac(id)});
for(const c of $$('.cubuk')){let y=null;c.addEventListener('pointerdown',e=>{y=e.clientY;c.setPointerCapture(e.pointerId)});c.addEventListener('pointerup',e=>{if(y!==null&&y-e.clientY>24)eve();y=null});c.addEventListener('click',eve)}
for(const b of $$('.kapa'))b.addEventListener('click',eve);
addEventListener('keydown',e=>{if(e.key!=='Escape')return;if(!$('.buyuk').hidden)fotoKapat();else eve()});

// fotoğraf cümledeki yerinden büyür
const by=$('.buyuk'),bi=$('img',by),bp=$('p',by),bk=$('.kp',by),pr=$('.perde',by),kf=$('.foto');let bn=0;
const yer=()=>{const k=kf.getBoundingClientRect(),l=by.getBoundingClientRect(),b=bi.offsetWidth;return`translate(${k.left+k.width/2-(l.left+bi.offsetLeft+b/2)}px,${k.top+k.height/2-(l.top+bi.offsetTop+b/2)}px) scale(${k.width/b})`};
kf.addEventListener('click',()=>{bn++;by.hidden=false;acik.a.inert=true;bk.focus({preventScroll:true,focusVisible:false});const ms=AZ.matches?1:560,y=yer();kf.style.visibility='hidden';git(bi,{transform:'none'},ms,{transform:y});for(const e of[pr,bk])git(e,{opacity:1},ms*.7,{opacity:0});git(bp,{opacity:1},ms*.6,{opacity:0}).effect.updateTiming({delay:ms*.34})});
function fotoKapat(hemen){const n=++bn,son=()=>{if(n!==bn)return;by.hidden=true;kf.style.visibility='';temizle(bi,pr,bp,bk)};if(acik)acik.a.inert=false;if(hemen){son();return}const ms=AZ.matches?1:420;git(bi,{transform:yer()},ms).finished.then(son,()=>{});for(const e of[pr,bk])git(e,{opacity:0},ms*.8);git(bp,{opacity:0},ms*.25);kf.focus({preventScroll:true,focusVisible:false})}
by.addEventListener('click',()=>fotoKapat());

// görünüm: yeni zemin inmeden değişmez, böylece boş kare görünmez
const td=$('.tema'),temaYaz=()=>{td.setAttribute('aria-pressed',kok.dataset.tema==='koyu');serit()};temaYaz();
td.addEventListener('click',async()=>{const y=kok.dataset.tema==='koyu'?'acik':'koyu',tel=getComputedStyle(kok).getPropertyValue('--z').includes('-tel')?'-tel':'',inen=['','-cam','-bulanik'].map(k=>{const i=new Image;i.src=`${KO}img/zemin-${y}${tel}${k}.jpg`;return i.decode().catch(()=>{})});await Promise.all(inen)
  const uy=()=>{kok.dataset.tema=y;temaYaz()};if(document.startViewTransition&&!AZ.matches)document.startViewTransition(uy);else uy();try{localStorage.setItem('tema',y)}catch{}});

// elle seçilen dil hatırlanır
$('.dil').addEventListener('click',e=>{try{localStorage.setItem('dil',e.currentTarget.hreflang)}catch{}});

matchMedia('(prefers-color-scheme: dark)').addEventListener('change',e=>{let s;try{s=localStorage.getItem('tema')}catch{}if(!s){kok.dataset.tema=e.matches?'koyu':'acik';temaYaz()}});

// cam parçaları zeminin tam arkalarına düşen bölümünü gösterir
const zem=$('.zem');let zo=1.6;
function camla(){const W=zem.offsetWidth,H=Math.max(zem.offsetHeight,$('.ev').offsetHeight),h=Math.max(H,W/zo),w=h*zo;for(const[k,v]of[['--zx',(W-w)/2],['--zy',(H-h)/2],['--cw',w],['--ch',h]])kok.style.setProperty(k,v+'px');for(const c of $$('.cam')){let x=0,y=0,e=c;while(e){x+=e.offsetLeft;y+=e.offsetTop;e=e.offsetParent}c.style.setProperty('--cx',(W-w)/2-x+'px');c.style.setProperty('--cy',(H-h)/2-y+'px')}}
// cam görseli inene kadar kartlar düz ve opak durur, sonra bir kez yerine oturur
const olcek=()=>{zo=getComputedStyle(kok).getPropertyValue('--z').includes('-tel')?780/1688:1.6;camla()};
olcek();addEventListener('resize',olcek);document.fonts?.ready.then(olcek);

{const i=new Image;i.src=getComputedStyle(kok).getPropertyValue('--zc').match(/url\(["']?(.*?)["']?\)/)[1].replace(/^.*img\//,KO+'img/');i.decode().catch(()=>{}).then(()=>kok.classList.add('cam-hazir'))}
// açılan sayfaların zemini boşta iner
setTimeout(()=>{new Image().src=getComputedStyle(kok).getPropertyValue('--zb').match(/url\(["']?(.*?)["']?\)/)[1].replace(/^.*img\//,KO+'img/')},900);

for(const a of $$('.app'))a.dataset.baslik=($('h1',a).textContent.trim()||'AppGeode').replace(/\s+/g,' ');
// doğrudan bağlantıyla gelinmişse geride ana ekran yoktur; kapatınca geri gitmez, ana ekranı açar
{const id=kimlik();if(id){derin=history.state?.derin||2;history.replaceState({derin},'');ac(id,{hemen:true})}}
