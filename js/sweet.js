/* 간식의 당류·포화지방과 술. "많이"의 기준은 앱이 지어내지 않고 아래 공식 자료에서 옮겼다(2026-12 확인).
   첨가당: 하루 열량의 10% 이내로 제한(2025 한국인 영양소 섭취기준, 보건복지부). 2,000kcal면 50g. 절반(5%, 25g)은 WHO 2015 지침의 추가 권고
   포화지방: 하루 열량의 7% 미만, 2,000kcal면 15g. 가공식품에서는 하루 8g 미만 권고(식품안전나라, 성인 영양지수 교육자료)
   술: 암 예방을 위해 하루 한두 잔도 피하기. 한 번에 여자 5잔, 남자 7잔부터 위험 음주(질병관리청 국가건강정보포털). 표준잔도 같은 곳의 값
   한 줄: 100g(또는 100mL)당 당류|포화지방|1회 섭취참고량(식품등의 표시기준 표 3)|근거. 근거가 숫자면 그 이름의 제품 여러 개의 가운데 값이고, 글이면 그 음식 한 줄의 값이다
   (공공데이터포털 15100066 가공식품, 15100070 음식). 한 제품의 정확한 값은 포장지가 먼저라서, 제품 정보에 당류를 적으면 그 값을 쓴다 */
const SUG={choco:'49|18|15|470',cakef:'18.9|8.9|70|28',ice:'12.7|5.7|100|16',snack:'10|5.9|30|323',jelly:'53|0|10|과일젤리',pancake:'16|3.2|70|74',donut:'16.8|7.9|70|294',pudding:'19|0.7|100|135',fries:'0.37|3.29||감자튀김',butteok:'19|7.4|70|122',cookie:'23|11.2|30|402',
binch:'37.5|17.5|30|빈츠',bichob:'40|16.8|30|비쵸비',pepero:'27.8|13|30|빼빼로',pepalm:'29.7|13.2|30|아몬드빼빼로',
sweetd:'11|0||콜라',juice:'6.9|0||오렌지주스',cofmilk:'6.9|0.9||커피우유',mocha:'6.8|1.2||카페모카',matcha:'7.6|0||녹차라떼',milktea:'8.6|1.6||밀크티'},
STDJ={beer:1.4/355,soju:6.7/360,makg:5/750,wine:2/150};
const sgOf=f=>{if(!hasO(SUG,f))return null;const[s,t,r,b]=SUG[f].split('|');return{s:+s,t:+t,ref:+r||0,by:b}},sgLim=()=>{const k=ntK();return{s:Math.round(k*.1/4),s2:Math.round(k*.05/4),t:Math.floor(k*.07/9),t2:Math.round(k*8/2000)}};
const gOf=x=>{if(x.q==null||x.a)return null;if(['g','mL'].includes(x.u))return x.q;const I=infoOf(x.f),o=I&&I.pg?convQ(x.q,x.u,I.pgu||'g',I):null;if(o!=null)return o;const t=ntOf(x),w=t&&wOf(x,t);return w?x.q*w[0]:null};
/* 간식이나 단 음료 하나: {s,t} 계산함, {miss} 양이나 값을 모름, null 세지 않는 음식(과일, 식사, 달지 않은 음료) */
function sgItem(x){const v=sgOf(x.f),I=infoOf(x.f),own=(FD[fdef(x.f).ic]||[])[1]==='s';if(swOf(x)===false&&x.f!=='juice')return null;if(!v&&!own&&swOf(x)!==true)return null;
  const g=gOf(x),p=I&&I.nq!=null&&I.s!=null&&x.q!=null&&!x.a?convQ(x.q,x.u,I.nu,I):null;if(p!=null)return{s:I.s*p/I.nq,t:v&&g!=null?v.t*g/100:0};return v&&g!=null?{s:v.s*g/100,t:v.t*g/100}:{miss:1}}
const alItem=x=>{if(!isAl(x.f))return null;const g=gOf(x);return hasO(STDJ,x.f)&&g!=null?g*STDJ[x.f]:-1};
/* 하루 합: 끼니에 적은 단 음료도 함께 센다. plus는 아직 적지 않은 '더 먹으면' */
function sgDay(k,plus){const r={s:0,t:0,n:0,miss:0,al:0,alN:0,alMiss:0};[...Object.values(S.meals[k]||{}).flatMap(e=>e.items),...(plus?[plus]:[])].forEach(x=>{const v=sgItem(x),a=alItem(x);if(v){r.n++;if(v.miss)r.miss++;else{r.s+=v.s;r.t+=v.t}}if(a!=null){r.alN++;a<0?r.alMiss++:r.al+=a}});return r}
/* 0 기준 안, 1 절반을 넘음, 2 하루 기준을 넘음. 그 음식이 보탠 것만 말한다 */
function sgLv(r,x){const L=sgLim(),v=x&&sgItem(x),a=x?!!v&&(v.miss?0:v.s>=.5):1,b=x?!!v&&(v.miss?0:v.t>=.5):1,s=Math.round(r.s),t=Math.round(r.t);
  return a&&s>L.s?{n:2,i:'s'}:b&&t>=L.t?{n:2,i:'t'}:a&&s>L.s2?{n:1,i:'s'}:b&&t>=L.t2?{n:1,i:'t'}:{n:0}}
const SGN={s:'당류',t:'포화지방'},sgOv=(r,i)=>i==='s'?Math.round(r.s)>sgLim().s:Math.round(r.t)>=sgLim().t,sgLT=i=>i==='s'?sgLim().s+'g까지':sgLim().t+'g 미만',gA1=v=>'약 '+Math.round(v)+'g',sgSrc=i=>i==='s'?`첨가당 하루 ${sgLim().s}g까지 (열량의 10%, 2025 한국인 영양소 섭취기준)`:`포화지방 하루 ${sgLim().t}g 미만 (열량의 7% 미만, 한국인 영양소 섭취기준)`,sgMiss=r=>r.miss?` · 양이나 값을 모르는 ${r.miss}개는 빠졌어요`:'';
const stdT=v=>`약 ${Math.round(v*10)/10}잔`;
/* 간식 창의 근거 */
function sgRows(k){const r=sgDay(k),L=sgLim(),o=[];if(r.n)o.push(['오늘 간식 당류',`${gA1(r.s)} · 기준 ${L.s}g까지${sgMiss(r)}`],['오늘 간식 포화지방',`${gA1(r.t)} · 기준 ${L.t}g 미만`]);if(r.alN)o.push(['오늘 술',`표준잔으로 ${stdT(r.al)}${r.alMiss?` · 도수를 모르는 ${r.alMiss}개는 빠졌어요`:''}`]);return o}
const sgNote=()=>`<p class="cap">당류와 포화지방은 식품의약품안전처 공개 자료의 값으로 어림했어요. 간식과 단 음료만 더했고, 우유가 든 것은 우유 속 당도 조금 들어 있어요. 기준은 하루 ${num(ntK())}kcal일 때예요. 진단이나 치료에 쓰는 값이 아니에요.</p><p class="cap">출처: 2025 한국인 영양소 섭취기준(보건복지부), 성인 영양지수 교육자료(식품안전나라), WHO 당류 지침, 국가건강정보포털(질병관리청)</p>`;
/* 영양 어림값 창에 붙는 두 칸 */
function sgBox(k){const r=sgDay(k);if(!r.n)return'';return`<h3>간식과 단 음료만</h3><div class="nr n2">${['s','t'].map(i=>{const o=sgOv(r,i)&&!(S.nt||{}).off;return`<div class="${o?'ov':''}"><span>${SGN[i]}</span><b>${gA1(r[i])}</b><small>기준 ${sgLT(i)}${o?'<em>기준보다 많아요</em>':''}</small></div>`}).join('')}</div>${r.miss?`<p class="cap">양이나 값을 모르는 ${r.miss}개는 빠졌어요.</p>`:''}`}
/* 끼니에 단 음료를 적어 하루 기준을 넘었을 때의 짧은 말 */
const sgMeal=(k,m)=>{const e=mealAt(k,m),r=sgDay(k);for(const x of e?.items||[]){const v=sgLv(r,x);if(v.n===2)return`오늘 간식·단 음료 ${SGN[v.i]}가 ${gA1(r[v.i])}이에요. 하루 기준(${sgLT(v.i)})보다 많아요`.replace('지방가','지방이')}return''};
/* 처음 적은 간식은 한 번 먹을 양을 물어본다. 음식마다 한 번만 묻고, 고르지 않아도 된다 */
const PLQ='mochi-star-plan-asked',plqL=()=>{try{const v=JSON.parse(localStorage.getItem(PLQ));return Array.isArray(v)?v:[]}catch(e){return[]}},plqAdd=f=>{try{localStorage.setItem(PLQ,JSON.stringify([...new Set([...plqL(),f])].slice(-200)))}catch(e){}};
function plqOf(x){const v=sgOf(x.f);if(!v||!v.ref||(FD[x.f]||[])[1]!=='s'||plOf(x.f)||vagueOf(x)||plqL().includes(x.f))return null;const g=gOf({f:x.f,u:x.u,q:1});if(!g)return null;const A=(AMT[x.u]||AMT0),n=v.ref/g,i=A.reduce((b,q,j)=>q<=n+.01?j:b,-1),j=clamp(Math.max(i,0)-1,0,Math.max(0,A.length-3));return{f:x.f,u:x.u,ref:v.ref,n,best:i<0?null:A[i],L:A.slice(j,j+3)}}
function plqCard(e){const q=e.items.map(plqOf).find(Boolean);if(!q)return'';const n=fdef(q.f).n,i=e.items.findIndex(x=>x.f===q.f),ml=q.f==='ice'?'mL':'g';return`<div class="plq"><b>${esc(jo(n,'은','는'))} 한 번에 얼마나 먹을지 정해 둘까?</b><small>식약처의 1회 섭취참고량은 ${q.ref}${ml}(${esc(n)} 약 ${n1(q.n)}${esc(q.u)})이에요. 보통 한 번에 먹는 양으로 정한 값이고, 권장량은 아니에요.</small><div class="qs">${q.L.map(a=>`<button data-a="plqs" data-f="${q.f}" data-u="${esc(q.u)}" data-q="${a}">${esc(amt(a,q.u))}${a===q.best?'<i>참고량</i>':''}</button>`).join('')}</div><div class="row"><button class="btn sm g" data-a="skplan" data-n="${i}">다른 양</button><button class="btn sm g" data-a="plqx" data-f="${q.f}">나중에</button></div></div>`}
Object.assign(ACT,{plqx:d=>{plqAdd(d.f);skDraw()},plqs:d=>{plqAdd(d.f);S.plan||(S.plan={});S.plan[d.f]={u:d.u,one:+d.q,day:null};save();SK.foc=skE().items.findIndex(x=>x.f===d.f);skDraw();$('box').scrollTop=0}});
/* 일주일 식단 돌아보기: 적은 날만 센다. 빈 날은 안 먹은 날이 아니다 */
let WKM=null,wkCK='';const monOf=k=>shiftK(k,-((dow(k)+6)%7));
function wkDraw(){const T0=today();if(wkCK!==CK||!WKM){wkCK=CK;WKM=monOf(CK>T0?T0:CK)}const K=[...Array(7)].map((_,i)=>shiftK(WKM,i)),R=K.filter(k=>k<=T0&&ate(k)),L=sgLim(),D=K.map(k=>({k,on:R.includes(k),r:sgDay(k)})),md=k=>`${+k.slice(5,7)}월 ${+k.slice(8)}일`,sn=R.filter(k=>ents(k,'s').some(([,e])=>e.items.length)).length,vg=R.filter(vegDay).length,al=D.filter(d=>d.on&&d.r.alN).length,miss=D.reduce((a,d)=>a+(d.on?d.r.miss:0),0),top=Math.max(L.s*1.25,...D.map(d=>d.r.s)),ovr=D.filter(d=>d.on&&Math.round(d.r.s)>L.s).length,c={};
  R.forEach(k=>new Set(ents(k,'s').flatMap(([,e])=>e.items.map(x=>x.f))).forEach(f=>c[f]=(c[f]||0)+1));const F=Object.entries(c).sort((a,b)=>b[1]-a[1]).slice(0,3),tile=(i,t,n)=>`<div><img src="${i}" alt=""><span>${t}</span><b>${n}일</b></div>`;
  $('wk').innerHTML=`<h2 class="t">일주일 식단 돌아보기</h2><div class="row wkn"><button class="ib" data-a="wkmv" data-n="-7" aria-label="지난주"><img src="${icon('left')}" alt=""></button><b class="g">${md(K[0])} ~ ${md(K[6])}</b><button class="ib" data-a="wkmv" data-n="7" aria-label="다음 주" ${shiftK(WKM,7)>T0?'disabled':''}><img src="${icon('right')}" alt=""></button></div>${!R.length?'<p class="no0">이 주에는 적은 식단이 없어요.</p>':`<div class="wkt ${al?'w4':''}">${tile(icon('bowl'),'식단 적은 날',R.length)}${tile(fimg('salad'),'채소 먼저',vg)}${tile(fimg('cookie'),'간식 먹은 날',sn)}${al?tile(fimg('beer'),'술 마신 날',al):''}</div>
  <div class="wkc"><h3>날마다 간식·단 음료의 당류</h3><p class="wkl">하루 기준 ${L.s}g</p><div class="wkb" style="--l:${L.s/top*100}%" role="img" aria-label="${D.map(d=>`${WD[dow(d.k)]}요일 ${d.on?gA1(d.r.s):'기록 없음'}`).join(', ')}. 하루 기준 ${L.s}g">${D.map(d=>{const o=d.on&&Math.round(d.r.s)>L.s;return`<i class="${o?'ov':''}">${d.on?`<em>${Math.round(d.r.s)}g</em><u style="height:${d.r.s>0?Math.max(2,d.r.s/top*100):0}%"></u>`:''}</i>`}).join('')}<s></s></div><div class="wkx" aria-hidden="true">${D.map(d=>`<span class="${d.k===T0?'td':''}">${WD[dow(d.k)]}</span>`).join('')}</div><p class="cap">${ovr?`빨간 막대는 하루 기준보다 많은 날이에요(${ovr}일). `:''}숫자가 없는 날은 식단을 적지 않은 날이에요.${miss?` 양이나 값을 모르는 ${miss}개는 빠졌어요.`:''}</p></div>
  ${F.length?`<p class="wkf"><small>자주 먹은 간식</small> ${F.map(([f,n])=>`<span><img src="${fimg(f)}" alt="">${esc(fdef(f).n)} ${n}일</span>`).join('')}</p>`:''}<details class="sk-d"><summary>기준과 출처</summary><p class="cap">${sgSrc('s')}</p>${sgNote()}</details>`}`}
Object.assign(ACT,{wkmv:d=>{const n=shiftK(WKM,+d.n);if(n<=today()){WKM=n;wkDraw()}}});
