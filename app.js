{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const rub=n=>n.toLocaleString('ru-RU').replace(/ /g,' ')+' ₽';
const pad=n=>String(n).padStart(2,'0');
const root=document.documentElement,knob=$('#knob');

/* ===== шов: слева 2016, справа 2026 ===== */
let cut=50,tw=0,dragging=false,touched=false;
const MOB=matchMedia('(max-width:860px)'),rest=()=>MOB.matches?0:50;
function setCut(v){cut=Math.max(0,Math.min(100,v));root.style.setProperty('--cut',cut.toFixed(2));knob.classList.toggle('dock',cut<14);
  knob.setAttribute('aria-valuenow',String(Math.round(cut)));
  knob.setAttribute('aria-valuetext',cut>=99?'Весь экран — 2016 год':cut<=1?'Весь экран — 2026 год':`Шов на ${Math.round(cut)} % ширины: слева 2016, справа 2026`)}
function tween(to,ms){cancelAnimationFrame(tw);const from=cut,t0=performance.now(),e=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
  const step=now=>{const t=Math.min(1,(now-t0)/ms);setCut(from+(to-from)*e(t));if(t<1)tw=requestAnimationFrame(step)};tw=requestAnimationFrame(step)}
const fromX=x=>x/root.clientWidth*100;
const used=()=>{touched=true;clearTimeout(pk);knob.classList.add('used')};let pk=0;
const kt=$('.kt',knob);const label=()=>{kt.textContent=MOB.matches?'сравнить с 2016':'тяните'};label();MOB.addEventListener('change',()=>{label();if(!touched)setCut(rest())});
[knob,$('#hit')].forEach(el=>{
  el.addEventListener('pointerdown',e=>{dragging=true;cancelAnimationFrame(tw);used();setCut(fromX(e.clientX));try{el.setPointerCapture(e.pointerId)}catch(_){}e.preventDefault()});
  el.addEventListener('pointermove',e=>{if(dragging)setCut(fromX(e.clientX))});
  const end=()=>{dragging=false};el.addEventListener('pointerup',end);el.addEventListener('pointercancel',end)});
knob.addEventListener('keydown',e=>{const k={ArrowLeft:-5,ArrowDown:-5,ArrowRight:5,ArrowUp:5,PageDown:-20,PageUp:20}[e.key];
  if(k!==undefined){e.preventDefault();cancelAnimationFrame(tw);used();setCut(cut+k)}
  else if(e.key==='Home'){e.preventDefault();used();tween(0,500)}
  else if(e.key==='End'){e.preventDefault();used();tween(100,500)}});
// шов виден, пока на экране разрезанные блоки
const vis=new Set();
const io=new IntersectionObserver(en=>{en.forEach(x=>x.isIntersecting?vis.add(x.target):vis.delete(x.target));document.body.classList.toggle('split',vis.size>0)},{rootMargin:'-46% 0px -46% 0px'});
$$('.pair').forEach(p=>io.observe(p));
// если фокус ушёл в скрытую часть 2026 — отодвигаем шов
document.addEventListener('focusin',e=>{if(!e.target.closest('.n'))return;const p=fromX(e.target.getBoundingClientRect().left);if(p<cut)tween(Math.max(0,p-4),450)});
// вход: страница открывается как сайт 2016 года, шов проходит и режет её
if(RM)setCut(rest());else{setCut(100);setTimeout(()=>{if(!touched)tween(rest(),1800)},650)}
// на телефоне шов стоит у края; заходя в блок, он один раз показывает, как было
function peek(){if(RM||touched||!MOB.matches)return;tween(60,650);clearTimeout(pk);pk=setTimeout(()=>{if(!touched)tween(0,700)},1900)}

/* ===== фото 2016: грузится по строчкам ===== */
const ldImg=$('.p-hero .o-ld img'),ldp=$('#ldp');
function loadOld(){if(RM){ldImg.style.setProperty('--ld','0%');ldp.textContent='';return}
  let k=0;const N=18,t=setInterval(()=>{k++;const p=Math.round(k/N*100);ldImg.style.setProperty('--ld',(100-p)+'%');ldp.textContent=p<100?`Загрузка… ${p}%`:'';if(k>=N)clearInterval(t)},420)}

/* ===== пометки маркером на старом сайте ===== */
function loop(x,y,w,h,seed){const cx=x+w/2,cy=y+h/2,rx=w/2+14,ry=h/2+10;let d='';const N=54;
  for(let i=0;i<=N;i++){const a=-2.6+i/N*Math.PI*2.18,j=1+Math.sin(i*.9+seed)*.03;d+=(i?'L':'M')+(cx+Math.cos(a)*rx*j).toFixed(1)+' '+(cy+Math.sin(a)*ry*j*(1+i/N*.08)).toFixed(1)}
  return {d,l:cx-rx,r:cx+rx,t:cy-ry,b:cy+ry,cx,cy}}
function marks(pair){const o=$('.o',pair);let box=$('.marks',o);if(box)box.remove();
  const T=$$('[data-m]',o);if(!T.length)return;
  box=document.createElement('div');box.className='marks';o.append(box);
  const page=$('.o-page',o),R=o.getBoundingClientRect(),P=page.getBoundingClientRect(),margin=P.left-R.left;
  const NS='http://www.w3.org/2000/svg',svg=document.createElementNS(NS,'svg');box.append(svg);
  const wide=margin>=170;let lastB=-1e9;
  T.forEach((t,i)=>{let r=t.getBoundingClientRect();if(!t.classList.contains('o-mq')){const rg=document.createRange();rg.selectNodeContents(t);const q=rg.getBoundingClientRect();if(q.width)r=q}
    const x=r.left-R.left,y=r.top-R.top;
    const L=loop(x,y,Math.min(r.width,P.width-40),r.height,i*1.3);
    const p=document.createElementNS(NS,'path');p.setAttribute('d',L.d);svg.append(p);
    const n=document.createElement('p');n.className='mk';n.textContent=t.dataset.m;box.append(n);
    let ax,ay,bx,by;
    if(wide){const wN=margin-34;n.style.width=wN+'px';n.style.textAlign='right';const h=n.offsetHeight;let top=Math.max(L.cy-h/2,lastB+14);n.style.left='12px';n.style.top=top+'px';lastB=top+h;
      ax=12+wN+6;ay=top+h/2;bx=L.l+6;by=L.cy}
    else{const wN=Math.min(230,P.width-40);n.style.width=wN+'px';n.classList.add('nw');const left=Math.max(P.left-R.left+10,Math.min(x+10,P.right-R.left-wN-10));let top=Math.max(L.b+8,lastB+10);
      n.style.left=left+'px';n.style.top=top+'px';lastB=top+n.offsetHeight;ax=left+24;ay=top;bx=Math.min(Math.max(left+24,L.l+20),L.r-20);by=L.b-2}
    const a=document.createElementNS(NS,'path');const mx=(ax+bx)/2,my=(ay+by)/2-(wide?18:0);
    const ang=Math.atan2(by-my,bx-mx),h1=ang+2.6,h2=ang-2.6;
    a.setAttribute('d',`M${ax.toFixed(1)} ${ay.toFixed(1)} Q${mx.toFixed(1)} ${my.toFixed(1)} ${bx.toFixed(1)} ${by.toFixed(1)} M${(bx+Math.cos(h1)*11).toFixed(1)} ${(by+Math.sin(h1)*11).toFixed(1)} L${bx.toFixed(1)} ${by.toFixed(1)} L${(bx+Math.cos(h2)*11).toFixed(1)} ${(by+Math.sin(h2)*11).toFixed(1)}`);svg.append(a)});
  $$('path',svg).forEach(p=>{const l=Math.ceil(p.getTotalLength())+2;p.style.strokeDasharray=l;p.style.strokeDashoffset=pair.classList.contains('seen')||RM?0:l})}
const MP=$$('.pair').filter(p=>p.querySelector('[data-m]'));
const drawAll=()=>MP.forEach(marks);
const seenIO=new IntersectionObserver(en=>en.forEach(x=>{if(!x.isIntersecting)return;seenIO.unobserve(x.target);const p=x.target;p.classList.add('seen');
  $$('.marks path',p).forEach(path=>path.style.strokeDashoffset=0);if(p.classList.contains('p-hero'))loadOld();if(!p.classList.contains('p-cov'))peek()}),{threshold:.3});
$$('.pair').forEach(p=>seenIO.observe(p));
let rz;addEventListener('resize',()=>{clearTimeout(rz);rz=setTimeout(()=>{alignCover();drawAll();fitMini()},150)});

/* ===== обложка: заголовок 2016 подгоняем под 2026, чтобы шов резал слова ===== */
function alignCover(){const c=$('.p-cov'),nh=$('h1',c),ow=$('.o-wa',c),nr=$('.res',c),ot=$('.o-tb',c);
  ow.style.fontSize='';ow.style.marginTop='';ow.style.lineHeight='';ot.style.marginTop='';ot.style.width='';
  const w=el=>{const r=document.createRange();r.selectNodeContents(el);return r.getBoundingClientRect().width};
  const k=w(nh)/w(ow);if(k>0&&isFinite(k))ow.style.fontSize=(parseFloat(getComputedStyle(ow).fontSize)*k).toFixed(1)+'px';
  ow.style.lineHeight=getComputedStyle(nh).lineHeight;
  const dy=nh.getBoundingClientRect().top-ow.getBoundingClientRect().top;ow.style.marginTop=(parseFloat(getComputedStyle(ow).marginTop)+dy).toFixed(1)+'px';
  if(!MOB.matches){ot.style.width=nr.getBoundingClientRect().width+'px';const dt=nr.getBoundingClientRect().top-ot.getBoundingClientRect().top;ot.style.marginTop=(parseFloat(getComputedStyle(ot).marginTop)+dt).toFixed(1)+'px'}}

/* ===== часы, статус, противень (время Москвы) ===== */
const HRS=d=>d===6?[7,15]:[6,22],DAYS=['Пн','Вт','Ср','Чт','Пт','Сб','Вс'];
function msk(){const p=Object.fromEntries(new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Moscow',weekday:'short',hour:'2-digit',minute:'2-digit',second:'2-digit',hourCycle:'h23'}).formatToParts(new Date()).map(x=>[x.type,x.value]));
  return {d:['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].indexOf(p.weekday),h:+p.hour%24,m:+p.minute,s:+p.second}}
let lastDay=-1;
function tick(){const t=msk(),[o,c]=HRS(t.d),now=t.h+t.m/60+t.s/3600,open=now>=o&&now<c;
  const nd=(t.d+1)%7,next=now<o?`сегодня в ${pad(o)}:00`:`${nd===0?'в понедельник':'завтра'} в ${pad(HRS(nd)[0])}:00`;
  $$('#st1,#st2,.scr-n .st').forEach(s=>s.classList.toggle('cl',!open));
  $('#st1 span').textContent=open?`Открыто до ${c}:00`:`Закрыто, откроемся ${next}`;
  $('.scr-n .st span').textContent=open?`Открыто до ${c}:00`:'Сейчас закрыто';
  $('#st2 span').textContent=open?'Открыто сейчас':'Сейчас закрыто';
  const left=c-now;$('#stn').textContent=open?`Сегодня до ${c}:00, ещё ${Math.floor(left)} ч ${Math.floor(left%1*60)} мин`:`Откроемся ${next}`;
  if(t.d!==lastDay){lastDay=t.d;$('#hrs').innerHTML=DAYS.map((n,k)=>`<tr${k===t.d?' class="td"':''}><td>${n}${k===t.d?', сегодня':''}</td><td>${pad(HRS(k)[0])}:00–${HRS(k)[1]}:00</td></tr>`).join('')}
  const stk=$('#stk');
  if(open){const sec=Math.floor((now-o)*3600),P=2400,l=P-sec%P,ago=Math.max(1,Math.floor(sec%P/60));
    $('#ov').innerHTML=`Следующий противень через <b>${pad(Math.floor(l/60))}:${pad(l%60)}</b>. Бурек с мясом в нём есть.`;
    stk.innerHTML=`<small>из печи</small><b>${ago} мин</b><small>назад</small>`}
  else{$('#ov').innerHTML=`Первый противень ${next}. Бурек с мясом в нём есть.`;stk.innerHTML=`<small>первый</small><b>${pad(now<o?o:HRS(nd)[0])}:00</b><small>противень</small>`}}
tick();setInterval(tick,1000);

/* ===== меню и заказ ===== */
const M=[{id:'meat',n:'Бурек с мясом',d:'Говядина, лук и чёрный перец',p:290,tag:'берут чаще всего'},
 {id:'cheese',n:'Бурек с сыром',d:'Мягкий сыр и каймак',p:260},
 {id:'spinach',n:'Бурек со шпинатом',d:'Шпинат, брынза и немного укропа',p:270},
 {id:'cherry',n:'Пита с вишней',d:'Кислая вишня в тонком тесте',p:230}];
const SD=[{id:'yog',n:'Йогурт',d:'питьевой, 0,5 л',p:120},{id:'cof',n:'Кофе по-турецки',d:'в джезве, с лукумом',p:150},{id:'boza',n:'Боза',d:'кисло-сладкий напиток из кукурузы',p:140}];
const ALL=Object.fromEntries([...M,...SD].map(m=>[m.id,m]));
const row=m=>`<li class="row">${M.includes(m)?`<img src="img/${m.id}.webp" alt="" width="800" height="560" loading="lazy">`:''}<div><h3>${m.n}${m.tag?` <span class="tag">${m.tag}</span>`:''}</h3><p>${m.d}</p></div><b class="pr">${m.p} ₽</b><button class="add" type="button" data-a="${m.id}" aria-label="Добавить в заказ: ${m.n}">+</button></li>`;
$('#grid').innerHTML=M.map(row).join('');
$('#sides').innerHTML=SD.map(row).join('');
const O=new Map();let slot=0,done=null,bn='',bp='';
function slots(){const t=msk(),[o,c]=HRS(t.d),now=t.h*60+t.m;let base,lab;
  if(now>=o*60&&now<c*60-30){base=now;lab=k=>`через ${[15,30,45][k]} мин`}
  else{const late=now>=c*60-30,d=late?(t.d+1)%7:t.d;base=HRS(d)[0]*60;lab=()=>late?'завтра':'сегодня'}
  return [15,30,45].map((a,k)=>{const v=Math.ceil((base+a)/5)*5;return {t:`${pad(Math.floor(v/60)%24)}:${pad(v%60)}`,l:lab(k)}})}
function render(){
  $$('[data-a]').forEach(b=>{const q=O.get(b.dataset.a);b.classList.toggle('on',!!q);b.textContent=q?`✓ ${q}`:'+'});
  const n=[...O.values()].reduce((a,b)=>a+b,0);$('#ordN').textContent=n;
  const el=$('#bag');
  if(done){el.innerHTML=`<p class="bag-h">Ждём вас</p><p class="bag-e">Код заказа, покажите на кассе:</p><p class="code">${done.code}</p><p class="bag-e">Заберите к <b style="color:#fff">${done.t}</b> на Покровке, 00. Оплата на месте. Когда всё будет готово, напишем в Telegram.</p><button class="bb" type="button" data-new style="margin-top:16px">Новый заказ</button>`;return}
  if(!O.size){el.innerHTML=`<p class="bag-h">Заказ</p><p class="bag-e">Пока пусто. Начните с бурека с мясом — его берут чаще всего.</p>`;return}
  const S=slots();if(slot>2)slot=0;const sum=[...O].reduce((a,[id,q])=>a+ALL[id].p*q,0);
  el.innerHTML=`<p class="bag-h">Заказ</p><ul class="bag-l">${[...O].map(([id,q])=>`<li><span>${ALL[id].n}</span><span class="qt"><button type="button" data-q="${id}" data-d="-1" aria-label="Меньше: ${ALL[id].n}">−</button><b>${q}</b><button type="button" data-q="${id}" data-d="1" aria-label="Больше: ${ALL[id].n}">+</button></span><span>${rub(ALL[id].p*q)}</span></li>`).join('')}</ul>
   <p class="bag-s" id="sl">Заберу</p><div class="slots" role="radiogroup" aria-labelledby="sl">${S.map((x,k)=>`<button type="button" role="radio" aria-checked="${k===slot}" data-s="${k}">${x.t}<small>${x.l}</small></button>`).join('')}</div>
   <label class="bag-f">Имя<input id="bn" autocomplete="given-name" value="${esc(bn)}"></label>
   <label class="bag-f">Телефон для Telegram<input id="bp" inputmode="tel" autocomplete="tel" value="${esc(bp)}"></label>
   <p class="err" id="berr" hidden>Нужны имя и телефон, чтобы написать, когда заказ будет готов.</p>
   <div class="bag-t"><span>Итого, оплата на месте</span><b>${rub(sum)}</b></div>
   <button class="bb" type="button" data-ok>Оформить к ${S[slot].t}</button>`}
document.addEventListener('input',e=>{if(e.target.id==='bn')bn=e.target.value;if(e.target.id==='bp')bp=e.target.value});
document.addEventListener('click',e=>{const t=e.target;
  const a=t.closest('[data-a]');if(a){O.set(a.dataset.a,(O.get(a.dataset.a)||0)+1);done=null;render();return}
  const q=t.closest('[data-q]');if(q){const v=(O.get(q.dataset.q)||0)+ +q.dataset.d;v>0?O.set(q.dataset.q,v):O.delete(q.dataset.q);render();return}
  const s=t.closest('[data-s]');if(s){slot=+s.dataset.s;render();$(`[data-s="${slot}"]`).focus();return}
  if(t.closest('[data-new]')){done=null;render();return}
  if(t.closest('[data-ok]')){const okN=bn.trim().length>1,okP=bp.replace(/\D/g,'').length>=10;$('#berr').hidden=okN&&okP;
    if(!(okN&&okP)){$(okN?'#bp':'#bn').focus();return}
    done={code:'Б-'+(100+Math.floor(Math.random()*900)),t:slots()[slot].t};O.clear();render();$('#bag .code').scrollIntoView({block:'center',behavior:RM?'auto':'smooth'})}});
render();

/* ===== карта ===== */
$('#map').innerHTML=`<svg viewBox="0 0 600 460" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Схема: от метро «Китай-город» две минуты пешком до пекарни на Покровке, 00">
 <rect width="600" height="460" fill="#efe6d6"/>
 ${[[20,20,150,108],[190,20,120,108],[330,20,250,96],[20,150,150,128],[330,150,108,128],[458,150,122,128],[20,300,240,140],[280,300,140,140],[440,300,140,140]].map(([x,y,w,h])=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="#e3d6bf"/>`).join('')}
 <circle cx="250" cy="214" r="60" fill="#f6efe2"/><circle cx="250" cy="214" r="40" fill="#cddfb3"/>
 <path d="M0 139H600M0 289H600M180 0V460M320 0V460M448 139V460" stroke="#fbf8f1" stroke-width="16"/>
 <text x="590" y="132" text-anchor="end" font-family="Geologica" font-weight="700" font-size="13" fill="#9a8770">Покровка</text>
 <text x="250" y="219" text-anchor="middle" font-family="Geologica" font-weight="700" font-size="13" fill="#4f7433">сквер</text>
 <g transform="translate(296 236)"><circle r="15" fill="#fff" stroke="#1f150c" stroke-width="3"/><text y="5" text-anchor="middle" font-family="Geologica" font-weight="800" font-size="14" fill="#1f150c">М</text></g>
 <text x="276" y="268" text-anchor="end" font-family="Geologica" font-size="13" fill="#1f150c">Китай-город, выход 9</text>
 <path class="rt" d="M310 244Q350 262 372 296T430 352" fill="none" stroke="#e5901a" stroke-width="6" stroke-linecap="round"/>
 <g transform="translate(430 356)"><path d="M0 0C-17-19-17-42 0-46C17-42 17-19 0 0Z" fill="#1f150c"/><circle cy="-31" r="7" fill="#e5901a"/></g>
 <g transform="translate(430 290)"><rect x="-58" y="-40" width="116" height="34" rx="17" fill="#1f150c"/><text y="-17" text-anchor="middle" font-family="Dela Gothic One" font-size="16" fill="#fff">Бурек.</text></g>
 <text x="362" y="340" text-anchor="end" font-family="Geologica" font-weight="700" font-size="14" fill="#1f150c">2 минуты</text>
</svg>`;

/* ===== телефон 2016: уменьшенная копия старого сайта ===== */
const mini=$('#miniO');
['.p-hero','.p-menu'].forEach(s=>{const c=$(s+' .o-page').cloneNode(true);c.querySelectorAll('[id]').forEach(e=>e.removeAttribute('id'));c.querySelectorAll('[data-m]').forEach(e=>e.removeAttribute('data-m'));mini.append(c)});
const mImg=$('.o-ld img',mini);if(mImg)mImg.style.setProperty('--ld','58%');
const mCap=$('.o-ph figcaption span',mini);if(mCap)mCap.textContent='Загрузка… 42%';
function fitMini(){const w=mini.parentElement.clientWidth;mini.style.transform=`scale(${(w/980).toFixed(4)})`}
fitMini();

/* ===== заявка студии ===== */
const au=$('#au'),clean=v=>v.trim().replace(/^https?:\/\//i,'').replace(/^www\./i,'').replace(/[/?#].*$/,'');
au.addEventListener('input',()=>{const v=clean(au.value)||'ваш-сайт.ru';$('#cu1').textContent=v;$('#cu2').textContent=v});
$('#askF').addEventListener('submit',e=>{e.preventDefault();const u=clean(au.value),c=$('#ac').value.trim(),ok=u.length>3&&u.includes('.')&&c.length>3;
  $('#aerr').hidden=ok;if(!ok){(u.length>3&&u.includes('.')?$('#ac'):au).focus();return}
  $('#askF').hidden=true;const o=$('#askOk');o.hidden=false;
  o.innerHTML=`<p class="ok-h">Приняли.</p><p>Разрез сайта <b>${esc(u)}</b> пришлём за два дня сюда: ${esc(c)}. Если сайт закрыт паролем, напишем и спросим доступ.</p>`;o.focus()});

alignCover();drawAll();
document.fonts&&document.fonts.ready.then(()=>{alignCover();drawAll()});
}
