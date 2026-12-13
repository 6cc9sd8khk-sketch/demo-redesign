/* РЕДИЗАЙН v2 — «Машина времени» */
(()=>{
const {$,$$,reduce,fine}=Kit;Kit.hold=!reduce;
const toast=t=>{const el=$('#toast');el.textContent=t;el.classList.add('op');clearTimeout(toast.t);toast.t=setTimeout(()=>el.classList.remove('op'),2200)};
const rsd=n=>n.toLocaleString('ru-RU')+' ₽';

/* ── иллюстрации выпечки ── */
function spiral(cx,cy,r0,r1,turns){let d='';const N=turns*40;for(let k=0;k<=N;k++){const t=k/N,a=t*turns*Math.PI*2,r=r0+(r1-r0)*t;d+=(k?'L':'M')+(cx+Math.cos(a)*r).toFixed(1)+' '+(cy+Math.sin(a)*r).toFixed(1)}return d}
function ill(k,f){
  if(k==='bu')return `<svg viewBox="0 0 200 160" aria-hidden="true"><ellipse cx="100" cy="128" rx="84" ry="14" fill="#2B1A10" opacity=".1"/><circle cx="100" cy="80" r="64" fill="#C9792F"/><path d="${spiral(100,80,4,58,3.2)}" fill="none" stroke="${f}" stroke-width="7" stroke-linecap="round"/><path d="${spiral(100,80,8,62,3.2)}" fill="none" stroke="#F2B56A" stroke-width="6" stroke-linecap="round"/><circle cx="100" cy="80" r="64" fill="none" stroke="#9A5420" stroke-width="3"/></svg>`;
  if(k==='pi')return `<svg viewBox="0 0 200 160" aria-hidden="true"><ellipse cx="100" cy="132" rx="80" ry="12" fill="#2B1A10" opacity=".1"/><rect x="26" y="40" width="148" height="86" rx="14" fill="#E9A55A"/><rect x="34" y="48" width="132" height="70" rx="10" fill="${f}"/>${[0,1,2,3,4].map(j=>`<path d="M${44+j*26} 48L${60+j*26} 118" stroke="#F2B56A" stroke-width="7" stroke-linecap="round"/>`).join('')}<rect x="26" y="40" width="148" height="86" rx="14" fill="none" stroke="#9A5420" stroke-width="3"/></svg>`;
  if(k==='ki')return `<svg viewBox="0 0 200 160" aria-hidden="true"><ellipse cx="100" cy="130" rx="80" ry="12" fill="#2B1A10" opacity=".1"/>${[[70,72,-14],[128,86,12]].map(([x,y,r])=>`<g transform="translate(${x} ${y}) rotate(${r})"><path d="M-46 10Q0 -50 46 10Q30 -8 0 -10Q-30 -8 -46 10Z" fill="#E9A55A" stroke="#9A5420" stroke-width="3" stroke-linejoin="round"/><path d="M-14 -22Q-6 -6 -12 6M8 -24Q12 -8 6 6" stroke="#9A5420" stroke-width="2.5" fill="none"/><circle cx="-6" cy="-12" r="2" fill="#fff"/><circle cx="12" cy="-6" r="2" fill="#fff"/></g>`).join('')}</svg>`;
  if(k==='cr')return `<svg viewBox="0 0 200 160" aria-hidden="true"><ellipse cx="100" cy="130" rx="80" ry="12" fill="#2B1A10" opacity=".1"/><path d="M28 104Q40 46 100 40Q160 46 172 104Q150 92 132 96Q118 72 100 72Q82 72 68 96Q50 92 28 104Z" fill="#E9A55A" stroke="#9A5420" stroke-width="3" stroke-linejoin="round"/><path d="M68 96Q76 64 100 58Q124 64 132 96M86 66Q92 50 100 48Q108 50 114 66" fill="none" stroke="#9A5420" stroke-width="2.5"/><ellipse cx="150" cy="124" rx="20" ry="9" fill="${f}"/></svg>`;
  if(k==='yo')return `<svg viewBox="0 0 200 160" aria-hidden="true"><ellipse cx="100" cy="138" rx="60" ry="10" fill="#2B1A10" opacity=".1"/><path d="M62 40H138L128 134H72Z" fill="#fff" stroke="#2B1A10" stroke-width="3" stroke-linejoin="round"/><rect x="58" y="30" width="84" height="14" rx="4" fill="${f}"/><rect x="72" y="70" width="56" height="34" rx="6" fill="${f}" opacity=".85"/><text x="100" y="93" text-anchor="middle" font-family="Unbounded" font-size="12" fill="#fff">ЙОГУРТ</text></svg>`;
  return `<svg viewBox="0 0 200 160" aria-hidden="true"><ellipse cx="96" cy="134" rx="66" ry="11" fill="#2B1A10" opacity=".12"/><path d="M84 40q-8-10 0-20M100 40q-8-10 0-20M116 40q-8-10 0-20" stroke="#B9A796" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M58 50H138V96Q138 128 98 128Q58 128 58 96Z" fill="#fff" stroke="#2B1A10" stroke-width="3"/><path d="M138 62Q162 62 160 82Q158 98 136 98" fill="none" stroke="#2B1A10" stroke-width="3"/><ellipse cx="98" cy="52" rx="38" ry="7" fill="${f}"/></svg>`}

const M=[['Бурек с мясом','b','bu','#8A3B22',290,'Говядина, лук, перец. Хит с 1999 года',1],['Бурек с сыром','b','bu','#FFF6DC',260,'Мягкий сыр и каймак',0],['Бурек с картошкой','b','bu','#F6D58B',240,'Картофель, лук, чёрный перец',0],['Бурек со шпинатом','b','bu','#5C8F3A',270,'Шпинат и брынза',0],
 ['Пита с яблоком','s','pi','#E5C15A',220,'Яблоки, корица, орехи',0],['Пита с вишней','s','pi','#B3243A',230,'Кислая вишня из сада',1],['Кифлы, 2 шт','s','ki','',120,'Мягкие рогалики с кунжутом',0],['Круассан с джемом','s','cr','#C8323A',180,'Сливочное масло, малиновый джем',0],
 ['Йогурт','d','yo','#2F6FB5',120,'Классика к буреку',1],['Домашний кофе','d','co','#5A3420',150,'Кофе по-турецки, в джезве',0],['Капучино','d','co','#C79A6B',220,'Двойной эспрессо и молоко',0],['Боза','d','yo','#C9A24A',140,'Традиционный напиток из кукурузы',0]]
 .map((r,i)=>({i,n:r[0],c:r[1],k:r[2],f:r[3],p:r[4],d:r[5],hot:r[6]}));
const BG={b:'#FCE7CF',s:'#FBE0DA',d:'#E3ECF5'};

/* мини-меню в окне */
$('#nwc').innerHTML=[0,1,4,8].map(i=>{const m=M[i];return `<div>${ill(m.k,m.f)}${m.n}<span>${m.p} ₽<i>+</i></span></div>`}).join('');

/* ── карта ── */
function mapSVG(id){return `<svg viewBox="0 0 600 460" preserveAspectRatio="xMidYMid slice" aria-label="Карта: пекарня на Неманиной, рядом площадь Китай-город">
 <rect width="600" height="460" fill="#EBDCC3"/>
 ${[[20,20,150,110],[190,20,120,110],[330,20,250,70],[20,150,150,130],[330,110,110,170],[460,110,120,170],[20,300,240,140],[280,300,140,140],[440,300,140,140]].map(([x,y,w,h])=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="#E2CFAF"/>`).join('')}
 <circle cx="250" cy="210" r="62" fill="#F7EBD6"/><circle cx="250" cy="210" r="40" fill="#BBD7A1"/><text x="250" y="214" text-anchor="middle" font-family="Manrope" font-weight="700" font-size="15" fill="#3F6B2A">Китай-город</text>
 <path d="M0 140H600M0 290H600M180 0V460M320 0V460M450 110V460" stroke="#F7EBD6" stroke-width="14"/>
 <text x="590" y="132" text-anchor="end" font-family="JetBrains Mono" font-size="12" fill="#8B7766">ПОКРОВКА</text>
 <path id="${id}r" d="M296 236Q330 250 360 290T430 360" fill="none" stroke="#E8762B" stroke-width="5" stroke-dasharray="2 12" stroke-linecap="round"/>
 <g transform="translate(430 360)"><circle r="30" fill="#E8762B" opacity=".2"><animate attributeName="r" values="14;40;14" dur="2.4s" repeatCount="indefinite"/><animate attributeName="opacity" values=".4;0;.4" dur="2.4s" repeatCount="indefinite"/></circle><path d="M0 0C-16-18-16-40 0-44C16-40 16-18 0 0Z" fill="#2B1A10" transform="translate(0 -2)"/><circle cy="-30" r="7" fill="#E8762B"/></g>
 <g transform="translate(430 300)"><rect x="-60" y="-50" width="120" height="34" rx="17" fill="#2B1A10"/><text y="-28" text-anchor="middle" font-family="Unbounded" font-weight="700" font-size="15" fill="#fff">Бурек</text></g>
 <g transform="translate(296 236)"><circle r="7" fill="#fff" stroke="#2B1A10" stroke-width="3"/></g>
 <text x="372" y="352" text-anchor="end" font-family="JetBrains Mono" font-size="13" fill="#2B1A10">2 мин пешком</text>
</svg>`}
$('#nwmap').innerHTML=mapSVG('a');$('#bkmap').innerHTML=mapSVG('b');

/* ── время в Москве ── */
const DAYS=['Пн','Вт','Ср','Чт','Пт','Сб','Вс'];
const HRS=d=>d===6?[7,15]:[6,22];
function bg(){const p=Object.fromEntries(new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Moscow',weekday:'short',hour:'2-digit',minute:'2-digit',second:'2-digit',hourCycle:'h23'}).formatToParts(new Date()).map(x=>[x.type,x.value]));
  return {d:['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].indexOf(p.weekday),h:+p.hour,m:+p.minute,s:+p.second}}
function status(){const t=bg(),[o,c]=HRS(t.d),now=t.h+t.m/60,open=now>=o&&now<c;
  const st=$('#bst');st.classList.toggle('cl',!open);st.lastChild.textContent=open?'Открыто':'Закрыто';
  $('#bsn').textContent=open?`Сегодня до ${c}:00 · ещё ${Math.floor(c-now)} ч ${Math.round((c-now)%1*60)} мин`:`Откроемся ${now<o?'сегодня':'завтра'} в ${String(now<o?o:HRS((t.d+1)%7)[0]).padStart(2,'0')}:00`;
  $('#bht').innerHTML=DAYS.map((n,k)=>`<tr${k===t.d?' class="td"':''}><td>${n}${k===t.d?' · сегодня':''}</td><td>${String(HRS(k)[0]).padStart(2,'0')}:00 – ${HRS(k)[1]}:00</td></tr>`).join('');
  /* противень каждые 40 минут */
  const sec=(t.h*3600+t.m*60+t.s)-o*3600,P=2400;let left,frac;
  if(open){left=P-(sec%P);frac=1-left/P;$('#ovt').textContent=`${String(Math.floor(left/60)).padStart(2,'0')}:${String(left%60).padStart(2,'0')}`;$('#hotS').textContent=`из печи ${Math.floor((P-left)/60)} мин назад`}
  else{frac=0;$('#ovt').textContent=`в ${String(now<o?o:HRS((t.d+1)%7)[0]).padStart(2,'0')}:00`;$('#hotS').textContent='горячий с 6 утра'}
  $('#ovc').setAttribute('stroke-dashoffset',(150.8*(1-frac)).toFixed(1))}
status();setInterval(status,1000);

/* ── меню и заказ ── */
const O=new Map();let cat='all',slot=0,step='l';
function grid(anim){const g=$('#bkg');const L=M.filter(m=>cat==='all'||m.c===cat);
  g.innerHTML=L.map(m=>`<article class="mi">${m.hot?'<span class="hot">хит</span>':''}<div class="il" style="background:${BG[m.c]}">${ill(m.k,m.f)}</div><b>${m.n}</b><p>${m.d}</p><div class="mf"><span>${m.p}</span><button class="ad${O.has(m.i)?' on':''}" type="button" data-a="${m.i}">${O.has(m.i)?'✓ '+O.get(m.i):'+'}</button></div></article>`).join('');
  if(anim&&!reduce)gsap.from(g.children,{y:30,opacity:0,duration:.6,stagger:.04,ease:'expo.out',clearProps:'all'});ScrollTrigger.refresh()}
$('#bktb').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;$$('#bktb button').forEach(x=>x.classList.toggle('on',x===b));cat=b.dataset.c;grid(true)});
$('#bkg').addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b)return;const i=+b.dataset.a;O.set(i,(O.get(i)||0)+1);upd();
  b.classList.add('on');b.textContent='✓ '+O.get(i);if(!reduce)gsap.fromTo(b,{scale:1.25},{scale:1,duration:.5,ease:'back.out(3)'});toast(`${M[i].n} — в заказе`)});
const cnt=()=>[...O.values()].reduce((a,b)=>a+b,0),sum=()=>[...O].reduce((a,[i,q])=>a+M[i].p*q,0);
const dr=$('#dr'),ovl=$('#ovl'),fab=$('#fab');
function upd(){const n=cnt();$('#ordN').textContent=n;$('#fabN').textContent=n;fab.classList.toggle('op',n>0&&!dr.classList.contains('op'));if(dr.classList.contains('op'))drawer()}
function open(){if(step==='ok')step='l';drawer();dr.classList.add('op');ovl.classList.add('op');fab.classList.remove('op');Kit.stop()}
function close(){dr.classList.remove('op');ovl.classList.remove('op');Kit.start();upd()}
$('#ordB').addEventListener('click',open);fab.addEventListener('click',open);ovl.addEventListener('click',close);addEventListener('keydown',e=>{if(e.key==='Escape')close()});
function slots(){const t=bg(),base=t.h*60+t.m;return [15,30,45,60].map(a=>{let v=Math.ceil((base+a)/5)*5;return `${String(Math.floor(v/60)%24).padStart(2,'0')}:${String(v%60).padStart(2,'0')}`})}
function drawer(){let h=`<div class="dr-h"><h3>${step==='ok'?'Ждём вас':'Заказ'}</h3><button type="button" data-x aria-label="Закрыть">✕</button></div>`;
  if(step==='ok'){dr.innerHTML=h+`<div class="dr-ok"><p>Код заказа — покажите на кассе</p><div class="cd">${dr._code}</div><p>Заберите к <b style="color:var(--br)">${dr._t}</b> на Покровке, 00. Оплата на месте. Мы написали в Telegram, когда будет готово.</p><button class="btn" type="button" data-x>Готово</button></div>`;return}
  if(!cnt()){dr.innerHTML=h+`<div class="dr-e"><p style="font:600 26px Unbounded;color:var(--br);letter-spacing:-.04em">Пока пусто</p><p style="margin:8px 0 22px">Начните с бурека с мясом — его берут чаще всего.</p><button class="btn" type="button" data-go>К меню</button></div>`;return}
  const S=slots();
  h+=`<div class="dr-l">${[...O].map(([i,q])=>{const m=M[i];return `<div class="ci"><div class="il" style="background:${BG[m.c]}">${ill(m.k,m.f)}</div><div><b>${m.n}</b><div class="qt"><button type="button" data-q="${i}" data-d="-1" aria-label="Меньше">−</button><span>${q}</span><button type="button" data-q="${i}" data-d="1" aria-label="Больше">+</button></div></div><span>${rsd(m.p*q)}</span></div>`}).join('')}</div>
   <div class="dr-f"><p style="font:700 13px Manrope;color:#8B7766">Заберу в</p><div class="sl">${S.map((t,k)=>`<button type="button" data-s="${k}"${k===slot?' class="on"':''}>${t}<small>через ${[15,30,45,60][k]} мин</small></button>`).join('')}</div>
   <input id="oN" placeholder="Имя" autocomplete="given-name" value="${dr._n||''}"><input id="oP" placeholder="Телефон для Telegram" inputmode="tel" autocomplete="tel" value="${dr._p||''}">
   <div class="tt"><small>Итого · оплата на месте</small><span>${rsd(sum())}</span></div><button class="btn" type="button" data-ok>Оформить к ${S[slot]}</button></div>`;
  dr.innerHTML=h}
const keep=()=>{const n=$('#oN'),p=$('#oP');if(n)dr._n=n.value;if(p)dr._p=p.value};
dr.addEventListener('click',e=>{const t=e.target;
  if(t.closest('[data-x]')){close();return}
  if(t.closest('[data-go]')){close();Kit.scrollTo($('#bkm'),{offset:-20});return}
  const q=t.closest('[data-q]');if(q){keep();const i=+q.dataset.q,v=(O.get(i)||0)+ +q.dataset.d;v>0?O.set(i,v):O.delete(i);drawer();upd();grid(false);return}
  const s=t.closest('[data-s]');if(s){keep();slot=+s.dataset.s;drawer();return}
  if(t.closest('[data-ok]')){keep();const n=$('#oN'),p=$('#oP');const bn=n.value.trim().length<2,bp=p.value.replace(/\D/g,'').length<8;n.classList.toggle('err',bn);p.classList.toggle('err',bp);
    if(bn||bp){toast('Нужны имя и телефон — чтобы написать, когда готово');return}
    dr._code='Б-'+(100+Math.floor(Math.random()*900));dr._t=slots()[slot];O.clear();step='ok';drawer();grid(false);$('#ordN').textContent=0;$('#fabN').textContent=0}});

/* ── телефон: до/после ── */
$('#pgo').append($('#old').cloneNode(true));$('#pgo .old').removeAttribute('id');
const phr=$('#phr'),phn=$('#phn'),phk=$('#phk');
const setPh=v=>{phn.style.clipPath=`inset(0 0 0 ${v}%)`;phk.style.left=`calc(12px + (100% - 24px) * ${v/100})`};
phr.addEventListener('input',()=>setPh(+phr.value));setPh(50);

/* ── машина времени ── */
const bw=$('#bw'),bwv=$('#bwv'),nw=$('#nw'),scn=$('#scn'),nts=$$('.nt');
function fit(){const tm=$('#tm'),mob=innerWidth<=900;const cs=getComputedStyle($('.tm-in'));
  let aw,ah;if(mob){aw=innerWidth-40;ah=innerHeight*.5}else{const col=$('.tm-in').clientWidth-parseFloat(cs.paddingLeft)-parseFloat(cs.paddingRight)-(innerWidth<=1200?250+200+40:300+250+60);aw=col;ah=tm.clientHeight-84-30-38}
  const s=Math.max(.15,Math.min(aw/1200,ah/1350));bw.style.setProperty('--s',s.toFixed(4));return s}
let S=fit();addEventListener('resize',()=>{S=fit();tmDraw(tmP)});
const MET=[[23,98,v=>Math.round(v)],[8.4,.9,v=>v.toFixed(1).replace('.',',')+' с'],[3.1,.24,v=>v<1?Math.round(v*1000)+' КБ':v.toFixed(1).replace('.',',')+' МБ'],[0,1,v=>v<.75?'нет':'30 сек']];
let tmP=-1,zon=-2;
function tmDraw(p){tmP=p;const y=p*1350;nw.style.clipPath=`inset(0 0 ${((1-p)*100).toFixed(2)}% 0)`;scn.style.top=(y*S)+'px';scn.style.opacity=p>0&&p<1?1:0;
  const z=p<=0?-1:y<140?0:y<650?1:y<1060?2:3;if(z!==zon){zon=z;nts.forEach((n,k)=>n.classList.toggle('on',k===z||(p>=1&&innerWidth>900)))}
  MET.forEach(([a,b,f],k)=>{const v=a+(b-a)*p,el=$('#m'+k);el.textContent=f(v);el.className=p>.5?'g':'r';$('#u'+k).style.width=(p*100)+'%'});
  const yr=Math.round(2016+10*p);$('#bwY').textContent=yr;const nu=p>.04;$('#bwL').textContent=nu?'🔒':'⚠ не защищено';$('#bwL').className=nu?'ok':'';$('#bwU').textContent=nu?'burek.ru':'www.burek-pekarnya.ru/index.htm'}

grid(false);
const pl=$('.pl');
if(reduce){pl.classList.add('off');tmDraw(1);return}
tmDraw(0);

/* прелоадер: IE8 грузится, потом 2026 */
Kit.stop();
$('#plp').innerHTML='<i></i>'.repeat(34);
gsap.timeline({onComplete:()=>{pl.classList.add('off');Kit.start();Kit.release();intro()}})
 .to('#plp i',{opacity:1,duration:.01,stagger:{each:.035,ease:'power2.in'}})
 .to('.pl-n',{clipPath:'circle(75% at 50% 50%)',duration:.9,ease:'expo.inOut'},'-=.2')
 .from('.pl-n b',{scale:.6,opacity:0,duration:.8,ease:'expo.out'},'<.2')
 .fromTo(pl,{clipPath:'inset(0% 0% 0% 0%)'},{clipPath:'inset(0% 0% 100% 0%)',duration:.9,ease:'expo.inOut'},'+=.25');
function intro(){const h=$('.in h1')._split;if(h)gsap.from(h.words,{yPercent:115,rotate:3,duration:1.3,stagger:.05,ease:'expo.out'});
  gsap.from('.in-st',{scale:0,rotate:-180,duration:1.4,ease:'expo.out',delay:.3});
  setTimeout(()=>{const o=$('.in h1 .yo');o.classList.add('nu');gsap.fromTo(o,{skewX:-14,scale:.9},{skewX:0,scale:1,duration:.9,ease:'elastic.out(1,.4)'})},2000)}

Kit.ready(()=>{
  const tl=gsap.timeline({scrollTrigger:{trigger:'#tm',pin:true,start:'top top',end:()=>'+='+innerHeight*3.4,scrub:.6,invalidateOnRefresh:true,onRefresh:()=>{S=fit();tmDraw(Math.max(0,tmP))}}});
  const st={p:0};tl.to({},{duration:.12}).to(st,{p:1,duration:1,ease:'none',onUpdate:()=>tmDraw(st.p)}).to({},{duration:.15});
  /* телефон: подсказка движением ползунка */
  ScrollTrigger.create({trigger:'#phone',start:'top 70%',once:true,onEnter:()=>{const o={v:50};gsap.timeline().to(o,{v:82,duration:.9,ease:'power2.inOut',onUpdate:()=>{setPh(o.v);phr.value=o.v}}).to(o,{v:22,duration:1.2,ease:'power2.inOut',onUpdate:()=>{setPh(o.v);phr.value=o.v}}).to(o,{v:50,duration:.9,ease:'power2.inOut',onUpdate:()=>{setPh(o.v);phr.value=o.v}})}});
  /* пар над хлебом */
  $$('.stm path').forEach((p,k)=>{const L=p.getTotalLength();gsap.set(p,{strokeDasharray:L,strokeDashoffset:L});gsap.timeline({repeat:-1,delay:k*.7}).to(p,{strokeDashoffset:0,opacity:.8,duration:1.6,ease:'sine.out'}).to(p,{opacity:0,y:-30,duration:1.2},'-=.4').set(p,{y:0,strokeDashoffset:L})});
  /* маршрут на карте */
  const r=$('#br');if(r)gsap.fromTo(r,{strokeDashoffset:200},{strokeDashoffset:0,ease:'none',repeat:-1,duration:4});
  $$('#pcg > div').forEach((d,k)=>ScrollTrigger.create({trigger:'#pcg',start:'top 80%',once:true,onEnter:()=>setTimeout(()=>d.classList.add('on'),k*220)}));
  gsap.from('.mi',{y:50,opacity:0,duration:1,stagger:.05,ease:'expo.out',clearProps:'all',scrollTrigger:{trigger:'#bkg',start:'top 85%'}});
  gsap.from('.live',{borderRadius:'140px 140px 0 0',ease:'none',scrollTrigger:{trigger:'.live',start:'top bottom',end:'top 30%',scrub:true}});
  ScrollTrigger.sort();ScrollTrigger.refresh();
});
})();
