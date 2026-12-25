document.documentElement.classList.add('js');
addEventListener('DOMContentLoaded',()=>{
const A={me:'assets/img/memoji/',badge:'assets/img/badge.webp'},
C=[['ZEST',['LAUNCHER','WINDOWS','2026'],'// zest','— a minimal app launcher for Windows: Win+F, type, run.','assets/img/cases/zest.svg','zest'],
['PIXEL',['COLOR PICKER','WINDOWS','2026'],'// pixel','— pick any color on screen, build palettes and harmonies.','assets/img/cases/pixel.svg','pixel'],
['PASTE',['CLIPBOARD','WINDOWS','2026'],'// paste','— clipboard history you can search, tag and keep encrypted.','assets/img/cases/paste.svg','paste'],
['DROP',['FILE SHELF','WINDOWS','2026'],'// drop','— park files on the edge of the screen, drag them out later.','assets/img/cases/drop.svg','drop'],
['TILE',['WINDOW MANAGER','WINDOWS','2026'],'// tile','— tiling window manager: auto tiling or manual zones, all from the keyboard.','assets/img/cases/tile.svg','tile'],
['TRKIT',['TEXT LIBRARY','6 LANGUAGES','2026'],'// trkit','— Turkish text hygiene: casing, normalization and slugs from one spec.','assets/img/cases/trkit.svg','trkit'],
['KEYFLOW',['SHORTCUTS','WINDOWS','2026'],'// keyflow','— global shortcuts for apps, files, folders and links, with conflict detection.','assets/img/cases/keyflow.svg','keyflow'],
['SWEEP',['DISK CLEANUP','WINDOWS','2026'],'// sweep','— see what fills your disk, find large and duplicate files, clean up through the Recycle Bin.','assets/img/cases/sweep.svg','sweep'],
['CMDR',['TERMINAL','POWERSHELL + CMD','2026'],'// cmdr','— define terminal shortcuts once and use them in PowerShell and CMD, with %1 and %* arguments.','assets/img/cases/cmdr.svg','cmdr'],
['MUTE',['VOLUME MIXER','WINDOWS','2026'],'// mute','— per-app volume from the tray: levels, one-click mute, profiles with shortcuts and per-app rules.','assets/img/cases/mute.svg','mute'],
['FONTLY',['FONT MANAGER','WINDOWS','2026'],'// fontly','— find fonts online, install them in one click and make them the default in your editors and terminal.','assets/img/cases/fontly.svg','fontly'],
['GLANCE',['FILE PREVIEW','WINDOWS','2026'],'// glance','— press Space in File Explorer to preview images, text, code, PDFs, audio and video.','assets/img/cases/glance.svg','glance']];
const $=i=>document.getElementById(i),root=document.documentElement,body=document.body,RM=matchMedia('(prefers-reduced-motion:reduce)').matches,
sleep=t=>new Promise(r=>setTimeout(r,RM?0:t)),W=()=>stage.clientWidth,H=()=>stage.clientHeight,mobile=()=>W()<=820,
TOUCH=matchMedia('(max-width:820px),(pointer:coarse)'),zoomed=()=>!!window.visualViewport&&visualViewport.scale>1.01;
const frame=$('frame'),stage=$('stage'),plate=$('plate'),cut=$('cut'),cplate=$('cplate'),screen=$('screen'),flash=$('flash'),wm=$('wm'),script=$('script'),badge=$('badge'),ticket=$('ticket'),desc=$('desc'),prev=$('prev'),next=$('next');
let mode='hero',idx=0,busy=0,lk=0;
function an(el,kf,o={}){el.getAnimations().forEach(a=>a.cancel());return el.animate(kf,{fill:'both',easing:'cubic-bezier(.2,.8,.2,1)',...o,duration:RM?0:o.duration,delay:RM?0:(o.delay||0)})}
/* assets */
const ld=new Promise(r=>{plate.onload=plate.onerror=r});
const src=(el,u)=>{if(el.getAttribute('src')!=u)el.src=u},TP='assets/img/touch/';
function art(){const t=TOUCH.matches,k=mobile()?'-m':'-w';src(plate,t?TP+'desk'+k+'.webp':'assets/img/desk.webp');src($('front'),t?TP+'desk'+k+'-front.webp':'assets/img/desk.webp');src(cplate,t?TP+'case'+k+'.webp':'assets/img/case-plate.webp')}
art();badge.querySelector('img').src=A.badge;
document.querySelector('.ph').style.backgroundImage='url("'+A.me+'smirk.webp")';
const shots=C.map(c=>{const im=document.createElement('img');im.alt=c[0]+' screenshot';im.decoding='async';im.onerror=()=>{im.style.visibility='hidden'};screen.insertBefore(im,flash);return im}),
shoot=i=>{const im=shots[i%C.length];if(!im.src)im.src=C[i%C.length][4]};
/* mobile copies */
const ui=$('ui'),mwm=wm.cloneNode(true),msc=script.cloneNode(true),mbox=document.createElement('div'),mbd=badge.cloneNode(true);
mwm.removeAttribute('id');mwm.setAttribute('viewBox','0 0 1440 240');mwm.classList.add('m-only','m-wm');
mwm.querySelector('linearGradient').id='g2';const mt=mwm.querySelector('text');mt.setAttribute('x',10);mt.setAttribute('y',210);mt.setAttribute('textLength',1420);mt.setAttribute('fill','url(#g2)');mwm.querySelectorAll('stop')[2].setAttribute('stop-opacity',.3);
msc.removeAttribute('id');msc.classList.add('m-only','m-script');mbd.removeAttribute('id');mbox.className='m-only m-badge';mbox.appendChild(mbd);
ui.prepend(mwm,msc,mbox);
const hero=()=>mobile()?[mwm,msc,mbd]:[wm,script,badge];
/* memoji: a pose for each link, others on click, leans to a near pointer */
const me=$('me'),LINKS={t1:'present',t2:'laptop',t3:'call',t4:'heart'},TAPS=['smirk','shrug','heart','call'];let want='',taps=0,tapT,nearE,leanF=0;
function face(n){if(want==n)return;want=n;const im=new Image();im.src=A.me+n+'.webp';im.decode().then(()=>{if(want==n){me.src=im.src;hop()}},()=>{if(want==n)want=''})}
function hop(){if(!RM&&root.dataset.in)me.animate([{transform:'none'},{transform:'scale(1.03,.97)',offset:.3},{transform:'scale(.985,1.02)',offset:.65},{transform:'none'}],{duration:420,easing:'ease-out'})}
function lean(){leanF=0;const r=cut.getBoundingClientRect(),dx=(nearE.clientX-r.x-r.width/2)/(r.width/2+150),dy=(nearE.clientY-r.y-r.height/2)/(r.height/2+150),on=mode=='hero'&&Math.abs(dx)<1&&Math.abs(dy)<1;
me.style.translate=on?dx*12+'px':'';me.style.rotate=on?dx*4+'deg':''}
if(!RM&&matchMedia('(hover:hover) and (pointer:fine)').matches)addEventListener('pointermove',e=>{nearE=e;leanF=leanF||requestAnimationFrame(lean)});
for(const[k,n]of Object.entries(LINKS)){const t=document.querySelector('.'+k),off=()=>face('greet');t.addEventListener('pointerenter',()=>face(n));t.addEventListener('pointerleave',off);t.addEventListener('focus',()=>face(n));t.addEventListener('blur',off)}
cut.onclick=()=>{face(TAPS[taps++%TAPS.length]);clearTimeout(tapT);tapT=setTimeout(()=>face('greet'),1800)};
/* the poses are 320 px files: never drawn past their real pixels by more than a hair; the desk hides the lower edge */
function fitMe(p){const w=Math.min(300,Math.max(240,320/devicePixelRatio)/p.s);cut.style.width=cut.style.height=w+'px';cut.style.left=720-w/2+'px';cut.style.top=582-w+'px'}
/* camera */
function pose(m){const w=W(),h=H();let s,x,y;
if(!mobile()){const cv=Math.max(w/1440,h/810),u=Math.min(w/1440,h/900);
if(m=='hero'){s=cv;x=(w-1440*s)/2;y=0}else{const top=66*u,fit=(h-top-28*u)/683;if(fit>=cv){s=cv;y=Math.min(0,Math.max(h-810*s,top-79*s))}else{s=fit;y=top-79*fit}x=(w-1440*s)/2}}
else if(m=='hero'){s=Math.min(w/760,.62*h/810);x=w/2-720*s;y=h-790*s}
else{const nh=.022*h+42+22,ub=62+ticket.offsetHeight+18+Math.max(60,desc.offsetHeight)+14;s=Math.min((w-28)/905,Math.max(.2,(h-nh-ub)/667));x=w/2-720*s;y=h-nh-762*s}
return{s,x,y}}
function fitHero(p){if(mobile())return;const{s,x,y}=p,vl=Math.max(0,-x/s),vr=Math.min(1440,(W()-x)/s),pad=18/s;
wm.style.left=vl+.6*pad+'px';wm.style.width=vr-vl-1.2*pad+'px';badge.style.left=Math.min(986,vr-pad-417)+'px';
const vb=Math.min(810,(H()-y)/s);badge.style.top=Math.min(-165,vb-56/s-935)+'px';script.style.left=vl+pad+70+'px'}
function place(m){const p=pose(m),c=m=='case';frame.style.transform=`translate(${p.x}px,${p.y}px) scale(${p.s})`;
frame.classList.toggle('m-case',c);stage.classList.toggle('m-case',c);
if(mobile()){root.style.setProperty('--mbs',W()*.27/582);root.style.setProperty('--th',ticket.offsetHeight+'px')}
if(m=='hero'){fitHero(p);fitMe(p)}ticket.inert=desc.inert=!c;cut.inert=c;if(root.dataset.in)document.querySelectorAll('.pre').forEach(el=>el.classList.remove('pre'))}
function fit(){art();root.style.setProperty('--n',(mobile()?W()/430:Math.min(W()/1440,H()/900))+'px');frame.classList.toggle('d-fade',!mobile());frame.classList.toggle('m-fade',mobile())}
const glide=s=>{frame.style.setProperty('--glide',s+'s');frame.classList.add('glide')};
/* case content */
function fillCase(i){const c=C[i];ticket.querySelector('h2').textContent=c[0];ticket.querySelector('.rows').innerHTML=c[1].map(r=>`<div>${r}</div>`).join('');
desc.children[0].textContent=c[2];desc.children[1].textContent=c[3];desc.children[2].textContent=[i+1,C.length].map(n=>String(n).padStart(2,0)).join(' / ');const a=desc.children[3];a.href='https://github.com/akiciemir/'+c[5];a.textContent='github.com/akiciemir/'+c[5];prev.classList.toggle('dim',i==0)}
function caseIn(i,first){an(ticket,[{opacity:0,transform:'translateY(-60px) rotate(-6deg)'},{opacity:1,transform:'translateY(6px) rotate(1.2deg)',offset:.7},{opacity:1,transform:'none'}],{duration:800,delay:first?150:0});
[...desc.children].forEach((c,k)=>an(c,[{opacity:0,transform:'translateY(14px)'},{opacity:1,transform:'none'}],{duration:600,delay:(first?250:80)+k*70}))}
function caseOut(){an(ticket,[{opacity:1,transform:'none'},{opacity:0,transform:'translateY(-40px) rotate(4deg)'}],{duration:380,easing:'cubic-bezier(.5,0,.75,0)'});
[...desc.children].forEach((c,k)=>an(c,[{opacity:1,transform:'none'},{opacity:0,transform:'translateY(-10px)'}],{duration:300,delay:k*40}))}
function sway(){if(RM)return;hero()[2].animate([{transform:'rotate(-1.1deg)'},{transform:'rotate(1.1deg)'}],{duration:3200,iterations:Infinity,direction:'alternate',easing:'ease-in-out'})}
/* entrance */
function enter(){if(root.dataset.in)return;root.dataset.in=1;
if(RM){root.classList.remove('js');return}
const fin=(el,a,f)=>{a.onfinish=()=>{el.classList.remove('pre');a.cancel();f&&f()}},[w,s,b]=hero();
document.querySelectorAll('.tag').forEach((t,i)=>fin(t,an(t,[{opacity:0,transform:'translateY(-40px) rotate(-4deg)'},{opacity:1,transform:'none'}],{duration:700,delay:120+i*80,easing:'cubic-bezier(.3,1.5,.5,1)'})));
fin(cut,an(cut,[{opacity:0,transform:'translateY(45%)'},{opacity:1,transform:'none'}],{duration:900,delay:200}));
fin(w,an(w,[{opacity:0,transform:'translateY(60px)',clipPath:'inset(100% 0 0 0)'},{opacity:1,transform:'none',clipPath:'inset(0)'}],{duration:1100,delay:260}));
fin(s,an(s,[{opacity:0,clipPath:'inset(0 100% 0 0)'},{opacity:1,clipPath:'inset(0)'}],{duration:900,delay:1050,easing:'cubic-bezier(.5,0,.3,1)'}));
fin(b,an(b,[{opacity:0,transform:'translateY(-120%) rotate(8deg)'},{opacity:1,offset:.2},{opacity:1,transform:'translateY(0) rotate(-3deg)',offset:.6},{opacity:1,transform:'rotate(1.6deg)',offset:.8},{opacity:1,transform:'rotate(0)'}],{duration:1500,delay:700}),sway);
fin($('hint'),an($('hint'),[{opacity:0},{opacity:1}],{duration:600,delay:1800}))}
Promise.race([Promise.all([document.fonts.ready,ld]),new Promise(r=>setTimeout(r,2500))]).then(()=>requestAnimationFrame(enter));setTimeout(enter,4000);
face('greet');setTimeout(()=>{shoot(0);[...new Set([...TAPS,...Object.values(LINKS)])].forEach(n=>{new Image().src=A.me+n+'.webp'})},2500);
/* hero -> laptop */
async function toCase(){if(busy||mode!='hero')return;busy=1;body.classList.add('busy');
const[w,s,b]=hero(),o={duration:380,easing:'cubic-bezier(.5,0,.75,0)',fill:'forwards'};
an(w,[{opacity:1,transform:'none'},{opacity:0,transform:'translateY(-40px)'}],o);an(s,[{opacity:1},{opacity:0}],o);an(b,[{opacity:1,transform:'none'},{opacity:0,transform:'translateY(-110%) rotate(-6deg)'}],o);
shoot(0);await sleep(330);mode='case';fillCase(0);glide(1.6);
place('case');an(cut,[{opacity:1},{opacity:0}],{duration:300});an(cplate,[{opacity:0},{opacity:1}],{duration:500});await sleep(500);plate.style.visibility=$('front').style.visibility='hidden';
arrive()}
async function arrive(){body.classList.add('is-case');idx=0;
screen.getAnimations().forEach(a=>a.cancel());screen.style.opacity=1;shots.forEach(v=>v.getAnimations().forEach(a=>a.cancel()));
an(flash,[{opacity:0},{opacity:.55},{opacity:0}],{duration:600,easing:'ease-out'});
an(shots[0],[{opacity:0,transform:'scale(1.06)'},{opacity:1,transform:'scale(1)'}],{duration:700});
caseIn(0,1);await sleep(700);busy=0;shoot(1);body.classList.remove('busy');frame.classList.remove('glide')}
/* switching */
async function swapTo(n){if(busy||mode!='case')return;busy=1;shoot(n);const old=shots[idx];
caseOut();an(old,[{opacity:1},{opacity:0}],{duration:350,easing:'linear'});await sleep(380);
an(flash,[{opacity:0},{opacity:.35},{opacity:0}],{duration:420,easing:'ease-out'});idx=n;fillCase(n);
an(shots[n],[{opacity:0,transform:'scale(1.04)'},{opacity:1,transform:'scale(1)'}],{duration:500});
caseIn(n,0);await sleep(520);old.getAnimations().forEach(a=>a.cancel());busy=0;shoot(n+1)}
/* back to hero */
async function toHero(){if(busy||mode!='case')return;busy=1;mode='hero';
caseOut();an(screen,[{opacity:1},{opacity:0}],{duration:300});
body.classList.remove('is-case');glide(.9);place('hero');plate.style.visibility=$('front').style.visibility='';
an(cut,[{opacity:0},{opacity:1}],{duration:700,delay:150});
const tone=getComputedStyle(plate).filter.replace('none',''),bl=n=>zoomed()?{}:{filter:tone+` blur(${n})`},clear=a=>a.onfinish=()=>a.cancel();
clear(an(cplate,[{opacity:1,...bl(0)},{opacity:0,...bl('12px')}],{duration:800,easing:'cubic-bezier(.65,0,.35,1)'}));
clear(an(plate,[{transform:'scale(1.12)',...bl('8px')},{transform:'scale(1)',...bl(0)}],{duration:900}));
await sleep(250);const[w,s,b]=hero(),o={duration:700,fill:'forwards'};
an(w,[{opacity:0,transform:'translateY(40px)'},{opacity:1,transform:'none'}],o);
an(s,[{opacity:0,clipPath:'inset(0 100% 0 0)'},{opacity:1,clipPath:'inset(0)'}],{...o,delay:250,easing:'cubic-bezier(.5,0,.3,1)'});
an(b,[{opacity:0,transform:'translateY(-110%) rotate(6deg)'},{opacity:1,transform:'translateY(0) rotate(-2deg)',offset:.7},{opacity:1,transform:'rotate(0)'}],{duration:1100,fill:'forwards'}).onfinish=sway;
await sleep(750);busy=0;frame.classList.remove('glide')}
/* about: folder off the desk, notebook out of the sleeve */
const dos=$('dossier'),scrim=$('scrim'),fback=$('fback'),ffront=$('ffront'),flap=$('flap'),book=$('book'),pager=$('pager'),leaves=[...book.querySelectorAll('.leaf')],N=leaves.length;
const DESK={x:825,y:598,w:291},T=(x,y,r,s)=>`translate(${x}px,${y}px) perspective(1400px) rotateX(${r}deg) scale(${s})`;
let page=0,bookT='';
const fs=()=>Math.min(1,(H()-60)/600,(W()-30)/440),solo=()=>W()<600,views=()=>solo()?2*N:N+1,bs=()=>Math.min(1.2,(H()-130)/520,(W()-24)/(solo()?380:760));
const bookPos=k=>T(solo()?(k%2?380*bs():0):(k?190*bs():0),solo()?-22:-28,0,bs()),faces=[...book.querySelectorAll('.face')];
function hideSides(keep){const cur=solo()?leaves[page>>1].children[page%2]:null;book.classList.toggle('solo',solo());faces.forEach(f=>f.classList.toggle('off',!!cur&&f!==cur&&!(keep&&keep.contains(f))))}
function deskT(){const p=pose('hero'),cx=p.x+DESK.x*p.s,cy=p.y+DESK.y*p.s,on=cx>0&&cx<W()&&cy>0&&cy<H();
return on?T(cx-W()/2,cy-H()/2,64,Math.max(.2,DESK.w*p.s/420)):T(0,H()*.6,64,.3)}
function setLeaves(k){const fl=solo()?Math.ceil(k/2):k;let mv=null;page=k;
leaves.forEach((l,i)=>{const f=i<fl;if(l.classList.contains('flip')!=f){mv=l;l.style.zIndex=99;setTimeout(()=>{l.style.zIndex=l.classList.contains('flip')?i+1:N-i;hideSides()},RM?0:900)}else l.style.zIndex=f?i+1:N-i;l.classList.toggle('flip',f)});
hideSides(mv);const nt=bookPos(k);if(nt!=bookT){an(book,[{transform:bookT||nt,opacity:1},{transform:nt,opacity:1}],{duration:900,easing:'cubic-bezier(.65,0,.35,1)'});bookT=nt}
$('pnum').textContent=(k+1)+' / '+views();$('pprev').classList.toggle('dim',!k);$('pnext').classList.toggle('dim',k==views()-1)}
function turn(k){if(busy||mode!='about'||k<0||k>=views())return;setLeaves(k)}
async function openAbout(){if(busy||mode=='about')return;if(mode=='case'){await toHero();if(busy)return}
busy=1;mode='about';body.classList.add('busy');dos.hidden=false;pager.inert=true;page=0;bookT='';
leaves.forEach((l,i)=>{l.classList.remove('flip');l.style.zIndex=N-i});book.classList.remove('out');
const d=deskT(),c=T(0,0,0,fs()),up=T(0,-330*fs(),0,fs()),io='cubic-bezier(.65,0,.35,1)';
an(scrim,[{opacity:0},{opacity:1}],{duration:600});an(flap,[{transform:'rotateX(0)'},{transform:'rotateX(0)'}],{duration:0});an(pager,[{opacity:0},{opacity:0}],{duration:0});
[fback,ffront,book].forEach(e=>an(e,[{transform:d,opacity:0},{transform:d,opacity:1,offset:.15},{transform:c,opacity:1}],{duration:800,easing:io}));
await sleep(800);
an(flap,[{transform:'rotateX(0)'},{transform:'rotateX(-178deg)'}],{duration:420,easing:'cubic-bezier(.5,0,.2,1)'});await sleep(300);
an(book,[{transform:c,opacity:1},{transform:up,opacity:1}],{duration:500,easing:io});await sleep(500);
book.classList.add('out');const gone=T(0,H()*.7,0,fs()*.9);
[fback,ffront].forEach(e=>an(e,[{transform:c,opacity:1},{transform:gone,opacity:0}],{duration:550,easing:'cubic-bezier(.5,0,.75,0)'}));
bookT=bookPos(0);an(book,[{transform:up,opacity:1},{transform:bookT,opacity:1}],{duration:700,easing:io});
setLeaves(0);await sleep(700);fback.style.visibility=ffront.style.visibility='hidden';an(pager,[{opacity:0},{opacity:1}],{duration:400});pager.inert=false;busy=0;$('pnext').focus({preventScroll:true})}
async function closeAbout(){if(busy||mode!='about')return;busy=1;pager.inert=true;an(pager,[{opacity:1},{opacity:0}],{duration:250});
if(page){setLeaves(0);await sleep(900)}
fback.style.visibility=ffront.style.visibility='';
const d=deskT(),c=T(0,0,0,fs()),up=T(0,-330*fs(),0,fs()),gone=T(0,H()*.7,0,fs()*.9),io='cubic-bezier(.65,0,.35,1)';
[fback,ffront].forEach(e=>an(e,[{transform:gone,opacity:0},{transform:c,opacity:1}],{duration:600,easing:io}));
an(book,[{transform:bookT,opacity:1},{transform:up,opacity:1}],{duration:600,easing:io});await sleep(600);
book.classList.remove('out');an(book,[{transform:up,opacity:1},{transform:c,opacity:1}],{duration:480,easing:io});await sleep(440);
an(flap,[{transform:'rotateX(-178deg)'},{transform:'rotateX(0)'}],{duration:400,easing:'cubic-bezier(.5,0,.2,1)'});await sleep(340);
[fback,ffront,book].forEach(e=>an(e,[{transform:c,opacity:1},{transform:d,opacity:1,offset:.85},{transform:d,opacity:0}],{duration:800,easing:io}));
an(scrim,[{opacity:1},{opacity:0}],{duration:600,delay:250});await sleep(850);
dos.hidden=true;mode='hero';body.classList.remove('busy');busy=0;$('about').focus({preventScroll:true})}
$('about').onclick=openAbout;$('deskhit').onclick=openAbout;
$('pprev').onclick=()=>turn(page-1);$('pnext').onclick=()=>turn(page+1);$('pclose').onclick=closeAbout;scrim.onclick=closeAbout;
book.addEventListener('click',e=>{const f=e.target.closest('.face');if(!f)return;const r=f.getBoundingClientRect(),back=solo()?e.clientX<r.left+r.width*.35:f.classList.contains('back');turn(page+(back?-1:1))});
addEventListener('keydown',e=>{if(mode!='about')return;const k=e.key;
if(k=='Escape'){e.stopImmediatePropagation();closeAbout()}
else if(['ArrowRight','ArrowDown','PageDown',' '].includes(k)){e.preventDefault();e.stopImmediatePropagation();turn(page+1)}
else if(['ArrowLeft','ArrowUp','PageUp'].includes(k)){e.preventDefault();e.stopImmediatePropagation();turn(page-1)}},true);
/* input */
const nxt=()=>mode=='hero'?toCase():mode=='about'?turn(page+1):swapTo((idx+1)%C.length),prv=()=>{if(mode=='case')idx?swapTo(idx-1):toHero();else if(mode=='about')turn(page-1)};
addEventListener('wheel',e=>{e.preventDefault();if(Math.abs(e.deltaY)<18||Date.now()<lk||busy)return;lk=Date.now()+900;e.deltaY>0?nxt():prv()},{passive:false});
/* a pinch, or panning around while zoomed in, is never a swipe */
let t0;addEventListener('touchstart',e=>t0=e.touches.length>1||zoomed()||e.target.closest('.hit')?null:e.touches[0],{passive:true});
addEventListener('touchend',e=>{if(!t0||busy||zoomed())return;const t=e.changedTouches[0],dx=t.clientX-t0.clientX,dy=t.clientY-t0.clientY;
if(Math.abs(dy)>=40&&Math.abs(dy)>=Math.abs(dx))dy<0?nxt():prv();else if(Math.abs(dx)>=40&&mode!='hero')dx<0?nxt():prv()});
addEventListener('keydown',e=>{const k=e.key,d=k=='ArrowDown'||k=='PageDown'||k==' ',u=k=='ArrowUp'||k=='PageUp',h=mode=='case'&&(k=='ArrowRight'||k=='ArrowLeft');
if(!(d||u||h))return;e.preventDefault();if(busy)return;(d||k=='ArrowRight')?nxt():prv()});
$('logo').onclick=toHero;$('port').onclick=()=>mode=='hero'&&toCase();
prev.onclick=prv;next.onclick=()=>mode=='case'&&nxt();$('shit').onclick=()=>mode=='case'&&nxt();
document.addEventListener('click',e=>{const b=e.target.closest('button');b&&b.blur()});
/* lanyard: drag the card sideways, it swings back on a damped spring */
function lanyard(b){const h=b.querySelector('.hit'),deg=(x,y)=>Math.atan2(x,y)*180/Math.PI,cl=(v,a,z)=>Math.min(z,Math.max(a,v));
let px=0,py=0,a0=0,d0=1,ang=0,k=1,v=0,kv=0,raf=0;
const put=()=>{b.style.rotate=ang+'deg';b.style.scale=mobile()?`var(--mbs) calc(var(--mbs)*${k})`:`1 ${k}`};
h.addEventListener('pointerdown',e=>{if(mode!='hero'||busy||RM)return;e.preventDefault();cancelAnimationFrame(raf);h.setPointerCapture(e.pointerId);h.classList.add('held');
const r=b.getBoundingClientRect();px=r.left+r.width/2;py=r.top;a0=ang+deg(e.clientX-px,e.clientY-py);d0=Math.hypot(e.clientX-px,e.clientY-py)/k;v=kv=0});
h.addEventListener('pointermove',e=>{if(!h.classList.contains('held'))return;
ang=cl(a0-deg(e.clientX-px,e.clientY-py),-28,28);k=cl(1+(Math.hypot(e.clientX-px,e.clientY-py)/d0-1)*.4,.98,1.06);put()});
const drop=()=>{if(!h.classList.contains('held'))return;h.classList.remove('held');let t=performance.now();
const step=n=>{const dt=Math.min(.032,(n-t)/1000);t=n;v+=(-90*ang-7*v)*dt;ang+=v*dt;kv+=(-320*(k-1)-20*kv)*dt;k+=kv*dt;
if(Math.abs(ang)+Math.abs(v)*.1+Math.abs(k-1)*200+Math.abs(kv)>.03){put();raf=requestAnimationFrame(step)}else{ang=v=kv=0;k=1;b.style.rotate=b.style.scale=''}};
raf=requestAnimationFrame(step)};
h.addEventListener('pointerup',drop);h.addEventListener('pointercancel',drop)}
lanyard(badge);lanyard(mbd);
badge.querySelector('.hit').addEventListener('pointerenter',()=>{if(mode!='hero'||RM||busy||badge.querySelector('.hit.held'))return;
badge.animate([{transform:'rotate(0)'},{transform:'rotate(-6deg)'},{transform:'rotate(4deg)'},{transform:'rotate(-2deg)'},{transform:'rotate(0)'}],{duration:1400,easing:'ease-out',composite:'add'})});
addEventListener('resize',()=>{if(zoomed())return late=1;relayout()});
let late=0;if(window.visualViewport)visualViewport.addEventListener('resize',()=>{if(late&&!zoomed())relayout()});
function relayout(){late=0;frame.classList.remove('glide');fit();place(mode=='about'?'hero':mode);if(mode=='about'&&!busy){bookT='';setLeaves(Math.min(page,views()-1))}}
fit();fillCase(0);place('hero');
});
