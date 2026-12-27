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
const temizle=(...e)=>e.forEach(x=>x.getAnimations().forEach(a=>a.id==='g'&&a.cancel()));

function ac(id,{nereden,hemen}={}){
  const a=document.getElementById(id);if(!a||a===acik?.a)return;
  const eski=acik?.a,el=nereden||kaynak(id),r=olc(el),n=++iter,kay=$('.kay',a);
  if(kapanan)bitir();
  for(const b of $$('.app'))if(b!==a&&b!==eski)b.hidden=true;
  a.style.zIndex=eski?6:5;if(eski)eski.style.zIndex=5;temizle(a,kay,...$$('.kapa,.cubuk',a));a.hidden=false;kay.scrollTop=0;ev.inert=true;kok.classList.add('acik');acik={a,r};
  document.title=a.dataset.baslik+' · Emre Gemici';
  const son=()=>{if(n!==iter)return;kok.dataset.dolu=id;temizle(a,kay,ev);if(eski)eski.hidden=true;a.style.zIndex=''};
  if(eski)eski.inert=true;a.inert=false;
  $('h1',a).focus({preventScroll:true});
  if(hemen){son();return}
  if(AZ.matches){git(a,{opacity:1},160,{opacity:0}).finished.then(son,()=>{});return}
  git(a,{clipPath:'inset(0px 0px 0px 0px round 0px)'},620,{clipPath:kes(r)},yol(r,.93,.93)).finished.then(son,()=>{});
  a.animate([{opacity:0},{opacity:1}],{duration:90,easing:'ease-out'});
  git(kay,{transform:'none'},620,{transform:kucuk(r)});
  // yazılar, sayfa kartın üstünü örttükten sonra gelir; iki metin üst üste görünmez
  kay.animate([{opacity:0},{opacity:1}],{duration:260,delay:90,easing:'ease-out',fill:'backwards'});
  // düğmeler sayfa yerine otururken belirir; sayfadan sayfaya geçerken yerlerinde kalırlar
  if(!eski)for(const d of $$('.kapa,.cubuk',a))d.animate([{opacity:0},{opacity:1}],{duration:320,delay:260,easing:'ease-out',fill:'backwards'});
  if(!eski)git(ev,{transform:'scale(.94)'},620,{transform:'none'});
}
let kapanan=null;
// geri tuşu bir önceki sayfaya dönüyorsa o sayfa altta hazır bekler, üstteki kendi düğmesine küçülür
function geriDon(id){
  const{a,r}=acik,alt=document.getElementById(id),n=++iter,kay=$('.kay',a);
  temizle(alt,$('.kay',alt));alt.hidden=false;alt.inert=false;alt.style.zIndex=5;a.style.zIndex=6;a.inert=true;
  acik={a:alt,r:olc(kaynak(id))};document.title=alt.dataset.baslik+' · Emre Gemici';$('h1',alt).focus({preventScroll:true});
  const son=()=>{if(n===iter)kok.dataset.dolu=id;a.hidden=true;a.style.zIndex=alt.style.zIndex='';temizle(a,kay)};
  if(AZ.matches){son();return}
  git(a,{clipPath:kes(r),opacity:0},420,{clipPath:'inset(0px 0px 0px 0px round 0px)',opacity:1}).finished.then(son,()=>{});git(kay,{transform:kucuk(r)},420,{transform:'none'});
}
function bitir(){const k=kapanan;if(!k)return;kapanan=null;k.hidden=true;temizle(k,$('.kay',k),ev,...$$('.kapa,.cubuk',k))}
function kapat(){
  if(!acik)return;const{a,r:r0}=acik,kay=$('.kay',a),n=++iter,yolda=a.getAnimations().some(x=>x.id==='g');
  if(!$('.buyuk').hidden)fotoKapat(true);
  for(const b of $$('.app'))if(b!==a){b.hidden=true;b.style.zIndex='';temizle(b,$('.kay',b))}
  a.style.zIndex='';delete kok.dataset.dolu;acik=null;kapanan=a;document.title=BAS;ev.inert=false;kok.classList.remove('acik');
  const el=kaynak(a.id),r=yolda?r0:olc(el);
  (el.closest('.oge')?$('.tam',el.closest('.oge')):el.closest('a')).focus({preventScroll:true,focusVisible:false});
  const son=()=>{if(n===iter||kapanan===a)bitir()};
  if(AZ.matches){git(a,{opacity:0},140).finished.then(son,()=>{});return}
  git(a,{clipPath:kes(r)},460,yolda?null:{clipPath:'inset(0px 0px 0px 0px round 0px)'},yolda?undefined:yol(r,.95,.05));
  a.animate([{opacity:1},{opacity:1,offset:.42},{opacity:0,offset:.8},{opacity:0}],{duration:460,fill:'both',id:'g'}).finished.then(son,()=>{});
  for(const d of $$('.kapa,.cubuk',a))git(d,{opacity:0},130);
  git(kay,{transform:kucuk(r),opacity:0},460,yolda?null:{transform:'none',opacity:1});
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
kf.addEventListener('click',()=>{bn++;by.hidden=false;acik.a.inert=true;bk.focus({preventScroll:true,focusVisible:false});const ms=AZ.matches?1:560,y=yer();kf.style.visibility='hidden';git(bi,{transform:'none'},ms,{transform:y});for(const e of[pr,bp,bk])git(e,{opacity:1},ms*.7,{opacity:0})});
function fotoKapat(hemen){const n=++bn,son=()=>{if(n!==bn)return;by.hidden=true;kf.style.visibility='';temizle(bi,pr,bp,bk)};if(acik)acik.a.inert=false;if(hemen){son();return}const ms=AZ.matches?1:420;git(bi,{transform:yer()},ms).finished.then(son,()=>{});for(const e of[pr,bp,bk])git(e,{opacity:0},ms*.8);kf.focus({preventScroll:true,focusVisible:false})}
by.addEventListener('click',()=>fotoKapat());

// görünüm: yeni zemin inmeden değişmez, böylece boş kare görünmez
const td=$('.tema'),temaYaz=()=>{const k=kok.dataset.tema==='koyu';td.setAttribute('aria-pressed',k);$('meta[name=theme-color]').content=k?'#0A0C1E':'#ffffff'};temaYaz();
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
