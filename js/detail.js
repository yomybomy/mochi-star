/* 음식마다 자세히: 고를 거리, 급식 묶음, 제품 정보, 음식 메모. 고르지 않은 것은 미상으로 두고 짐작하지 않는다 */
const SG=['무가당','가당','모름'],COOKS=(...a)=>['c','조리법',a],GD=['g','가당 여부',SG];
/* [열쇠, 이름, 고를 것, 이름도 함께 보이기]. 음식과 관련 있는 것만 적는다 */
const OPT={
  coffee:[['k','종류',['아메리카노','라떼','카푸치노','믹스커피','디카페인']],['t','온도',['따뜻하게','차갑게']],['m','우유',['없음','일반','저지방','두유','귀리'],1],['y','시럽',['없음','조금','보통','많이'],1]],
  iceam:[['k','종류',['아메리카노','콜드브루','디카페인']],['m','우유',['없음','일반','저지방','두유','귀리'],1],['y','시럽',['없음','조금','보통','많이'],1]],
  latte:[['k','종류',['카페라떼','카푸치노','바닐라라떼','카페모카','디카페인']],['t','온도',['따뜻하게','차갑게']],['m','우유',['일반','저지방','두유','귀리'],1],['y','시럽',['없음','조금','보통','많이'],1]],
  egg:[COOKS('삶음','프라이','찜','말이','스크램블')],fegg:[COOKS('반숙','완숙')],
  beef:[['p','부위',['등심','안심','갈비','차돌박이','불고기감','사태']],COOKS('구이','볶음','찜','수육','국물용')],
  meat:[['p','부위',['삼겹살','목살','앞다리','뒷다리','등심','갈비','항정살']],COOKS('구이','볶음','찜','수육','튀김')],
  breast:[['p','부위',['가슴살','안심','다리살','날개','닭봉']],COOKS('구이','삶음','볶음','찜','튀김')],
  sam:[COOKS('구이','수육','볶음')],fish:[COOKS('구이','조림','찜','튀김')],salmon:[COOKS('회','구이','훈제')],shrimp:[COOKS('생새우','찜','구이','튀김')],tofu:[COOKS('그대로','부침','조림','찌개')],
  salad:[['d','드레싱',['없음','오리엔탈','발사믹','참깨','시저','마요','오일'],1],['e','드레싱 양',['조금','보통','많이'],1]],
  pump:[['z','크기',['미니','보통']]],
  soy:[['k','종류',['우유','저지방 우유','두유','귀리음료']],GD],yog:[['k','종류',['떠먹는','마시는','그릭']],GD],proshake:[GD],juice:[GD],matcha:[['t','온도',['따뜻하게','차갑게']],GD]
};
const optOf=f=>OPT[fdef(f).ic]||[],OPV=(()=>{const o={};Object.values(OPT).flat().forEach(([k,,L])=>L.forEach(v=>(o[k]||(o[k]=new Set)).add(v)));return o})();
const okO=o=>{if(!o||typeof o!=='object'||Array.isArray(o))return;const r={};for(const k in OPV)if(hasO(o,k)&&OPV[k].has(o[k]))r[k]=o[k];return Object.keys(r).length?r:undefined};
const dtx=x=>x.o?[...optOf(x.f),...Object.values(OPT).flat()].filter((g,i,A)=>x.o[g[0]]&&g[2].includes(x.o[g[0]])&&A.findIndex(z=>z[0]===g[0]&&z[2].includes(x.o[g[0]]))===i).map(g=>g[0]==='g'?(x.o.g==='모름'?'가당 여부 모름':x.o.g):(g[3]?g[1]+' ':'')+x.o[g[0]]).join(' · '):'';
/* 적어 둔 가당 여부와 시럽만 믿는다. 모르면 undefined */
const swOf=x=>x&&x.o?(x.o.g==='가당'||['조금','보통','많이'].includes(x.o.y)?true:x.o.g==='무가당'||x.o.y==='없음'?false:undefined):undefined;
/* 급식 묶음: 칸마다 양을 고르고, 따로 담은 음식이 있는 칸은 그 음식 양만 쓴다 */
const TRAY=[['r','밥'],['s','국'],['b','반찬'],['d','후식']],TRV=['안 먹음','조금','절반','거의 다','전부'],RICE=new Set('rice mrice nurung porridge oat fried_r bibim curry hoedeop noodle udon pasta ramen jja gimbap'.split(' '));
const rowOf=f=>{const k=fdef(f).ic,c=(FD[k]||FD.etc)[1];return RICE.has(k)?'r':WET.has(k)?'s':c==='f'||c==='s'||c==='d'||k==='yog'?'d':'b'};
const okB=b=>{if(!b||typeof b!=='object')return;const r={};TRAY.forEach(([k])=>{if(TRV.includes(b[k]))r[k]=b[k]});return Object.keys(r).length?r:undefined};
const inRow=(L,k)=>L.filter(x=>x.g&&rowOf(x.f)===k),cnt=L=>L.filter(x=>!x.g).length;
const trayFix=L=>{const s=L.find(x=>x.f==='school');if(!s){L.forEach(x=>delete x.g);return L}delete s.g;if(s.b){TRAY.forEach(([k])=>{if(inRow(L,k).length)delete s.b[k]});if(!Object.keys(s.b).length)delete s.b}return L};
/* 안 먹었어요: 기록 전과 다르다. 식사에만 있고 별과 끼니 수에는 넣지 않는다 */
const skipAt=(k,m)=>!!mealAt(k,m)?.skip,fed=(k,m)=>itemsOf(k,m).length>0,ate=k=>Object.values(S.meals[k]||{}).some(e=>e.items.length);
/* 제품 정보: 포장지에 적힌 것만. 바꿀 근거가 있을 때만 계산한다 */
const NUT=[['kcal','열량','kcal'],['c','탄수화물','g'],['s','당류','g'],['p','단백질','g'],['fat','지방','g'],['na','나트륨','mg']],PUN=['봉지','상자','팩','병','캔','통'],PNU=['개','조각','장','알','가닥'],GML=['g','mL'],HOW=['그대로','전자레인지','에어프라이어','끓임','구움'];
const infoOf=f=>(S.info||{})[f],okI=v=>{if(!v||typeof v!=='object'||Array.isArray(v))return;const r={},n=(k,a=.01)=>{const x=num0(v[k],a,99999);if(x!=null)r[k]=x},t=(k,L)=>{if(L.includes(v[k]))r[k]=v[k]};n('pn');n('pg');n('dq');n('nq');NUT.forEach(([k])=>n(k,0));t('pu',PUN);t('pnu',PNU);t('pgu',GML);t('how',HOW);['du','nu'].forEach(k=>{const u=str0(v[k],8);if(u)r[k]=u});if(r.dq==null)delete r.du;if(!NUT.some(([k])=>r[k]!=null)||r.nq==null||!r.nu){delete r.nq;delete r.nu;NUT.forEach(([k])=>delete r[k])}if(r.pn==null)delete r.pnu;if(r.pg==null)delete r.pgu;if(r.pn==null&&r.pg==null)delete r.pu;return Object.keys(r).length?r:undefined};
const rates=I=>({...(I.pu?{[I.pu]:1}:{}),...(I.pu&&I.pn&&I.pnu?{[I.pnu]:I.pn}:{}),...(I.pu&&I.pg&&I.pgu?{[I.pgu]:I.pg}:{})}),convQ=(q,u,to,I)=>{if(u===to)return q;const R=rates(I);return R[u]&&R[to]?q/R[u]*R[to]:null};
const n1=v=>String(v>=100?Math.round(v):Math.round(v*10)/10),pkT=I=>I.pu&&(I.pn||I.pg)?`1${I.pu} = `+[I.pn&&fq(I.pn).trim()+I.pnu,I.pg&&n1(I.pg)+I.pgu].filter(Boolean).join(' · '):'';
/* 먹은 양만큼의 표시 영양: {t} 계산함, {why} 계산하지 않은 까닭 */
function nutOf(x){const I=infoOf(x.f);if(!I||I.nq==null)return null;if(x.q==null||x.a)return{why:'먹은 양을 숫자로 고르면 계산해요.'};const v=convQ(x.q,x.u,I.nu,I);if(v==null)return{why:`‘${x.u}’ 단위는 ${I.nu} 기준으로 바꿀 근거가 없어서 계산하지 않았어요.`};const r=v/I.nq;return{t:(x.ap?'약 ':'')+NUT.filter(([k])=>I[k]!=null).map(([k,n,u])=>`${n} ${n1(I[k]*r)}${u}`).join(' · ')}}
/* 자세히 창 */
const lastO=f=>{for(const k of Object.keys(S.meals).sort().reverse().slice(0,120))for(const[m,e]of Object.entries(S.meals[k]))if(!(T&&k===T.k&&m===T.m)){const i=e.items.find(x=>x.f===f&&x.o);if(i)return i}return null};
function dtDraw(){const x=T.items[T.sel];if(!x)return close();const top=$('sh').hidden?0:$('box').scrollTop,d=fdef(x.f),I=infoOf(x.f),N=nutOf(x),G=optOf(x.f),L=G.length&&!x.o?lastO(x.f):null;
  sheet(`<div class="row"><img src="${fimg(x.f)}" alt="" style="width:36px"><h2 class="g">${esc(d.n)}</h2><button class="btn sm" data-a="dtx">닫기</button></div>${L?`<button class="btn w" data-a="dtlast">지난번처럼 <small>${esc(dtx(L))}</small></button>`:''}
  ${G.map(([k,n,V])=>`<p class="cap">${n}</p><div class="qs dto">${V.map(v=>`<button data-a="dto" data-k="${k}" data-v="${v}" aria-pressed="${x.o?.[k]===v}">${v}</button>`).join('')}</div>`).join('')}
  <label>이 음식 메모<input id="dt-n" maxlength="60" value="${esc(x.n||'')}" placeholder="없어도 돼요" autocomplete="off"></label>
  <div class="dti"><div class="row"><b class="g">제품 정보</b><button class="btn sm" data-a="mif">${I?'고치기':'적기'}</button></div>${I?[pkT(I),I.how&&'조리법 '+I.how,I.nq!=null&&`${n1(I.nq)}${I.nu}에 `+NUT.filter(([k])=>I[k]!=null).map(([k,n,u])=>`${n} ${n1(I[k])}${u}`).join(' · ')].filter(Boolean).map(t=>`<p>${esc(t)}</p>`).join(''):'<p>포장지에 적힌 양과 영양 정보를 한 번 적어 두면 다음에도 써요.</p>'}${N?`<p class="nu">${N.t?`<b>내가 먹은 ${esc(qtx({...x,sh:0,w1:0,w2:0}))}</b><br>${esc(N.t)}<br><small>포장지에 적힌 숫자로만 계산했어요.</small>`:esc(N.why)}</p>`:''}</div>
  ${estP(x)}
  <button class="btn w" data-a="lkfd">먹은 횟수 보기</button><div class="row">${d.own?'<button class="btn g" data-a="medf">이름·그림 고치기</button>':''}<button class="btn go g" data-a="dtx">완료</button></div>`);$('box').scrollTop=top}
let IFD=null;const ifKeep=()=>{document.querySelectorAll('#box [data-if]').forEach(e=>{const v=e.value.trim();IFD[e.dataset.if]=v===''?null:+v})};
function ifDraw(){const top=$('box').scrollTop,D=IFD,inp=(k,l)=>`<input data-if="${k}" type="number" inputmode="decimal" min="0" step="any" value="${D[k]??''}" aria-label="${l}">`,pk=(k,L)=>`<div class="qs dto">${L.map(v=>`<button data-a="ifu" data-k="${k}" data-v="${esc(v)}" aria-pressed="${D[k]===v}">${esc(v)}</button>`).join('')}</div>`,all=[...new Set([...GML,D.pu,D.pnu,fdef(D.id).u[0]])].filter(Boolean);
  sheet(`<h2>${esc(fdef(D.id).n)} 제품 정보</h2><p class="cap">포장지에 적힌 대로만 적어 주세요. 모르는 칸은 비워 두면 미상으로 남아요.</p>
  <h3>포장</h3>${pk('pu',PUN)}<div class="ifr"><span>1${D.pu}에</span>${inp('pn','낱개 수')}<span>${D.pnu}</span></div>${pk('pnu',PNU)}<div class="ifr"><span>1${jo(D.pu,'은','는')} 모두</span>${inp('pg','전체 양')}${pk('pgu',GML)}</div>
  <h3>기본으로 보여 줄 양</h3><p class="cap">양 단추 맨 앞에 나와요. 저절로 기록되지는 않아요.</p><div class="ifr">${inp('dq','기본 양')}${pk('du',all)}</div>
  <h3>조리법</h3>${pk('how',HOW)}
  <h3>영양 정보</h3><div class="ifr"><span>기준</span>${inp('nq','영양 정보 기준량')}${pk('nu',all)}</div><div class="ifn">${NUT.map(([k,n,u])=>`<label>${n} (${u})${inp(k,n)}</label>`).join('')}</div>
  <p class="er" id="er" role="alert"></p><div class="row"><button class="btn go g" data-a="ifok">저장</button>${infoOf(D.id)?'<button class="btn" data-a="ifdel">지우기</button>':''}<button class="btn" data-a="ifcl">닫기</button></div>`);$('box').scrollTop=top}
Object.assign(ACT,{
  mdt:()=>dtDraw(),dtx:()=>{close();mealDraw()},dto:d=>{const x=T.items[T.sel],o={...x.o};if(o[d.k]===d.v)delete o[d.k];else o[d.k]=d.v;if(Object.keys(o).length)x.o=o;else delete x.o;T.dirty=1;mealDraw();dtDraw()},dtlast:()=>{const x=T.items[T.sel],L=lastO(x.f);if(L){x.o={...L.o};T.dirty=1}mealDraw();dtDraw()},
  mb:d=>{const x=T.items[T.sel],b={...x.b};if(b[d.k]===d.v)delete b[d.k];else b[d.k]=d.v;if(Object.keys(b).length)x.b=b;else delete x.b;if(x.a==='모름')delete x.a;T.dirty=1;mealDraw()},mg:()=>{const x=T.items[T.sel];if(x.g)delete x.g;else x.g=1;trayFix(T.items);T.dirty=1;mealDraw()},
  mskip:()=>{T.skip=T.skip?0:1;T.dirty=1;mealDraw()},
  mif:()=>{const f=T.items[T.sel].f,I=infoOf(f)||{};IFD={pu:'봉지',pnu:'개',pgu:'g',du:I.pnu||fdef(f).u[0],nu:'g',...I,id:f};ifDraw();$('box').scrollTop=0},ifu:d=>{ifKeep();IFD[d.k]=d.k==='how'&&IFD.how===d.v?null:d.v;ifDraw()},ifcl:()=>dtDraw(),
  ifok:()=>{ifKeep();const D=IFD,er=t=>{$('er').textContent=t;$('er').scrollIntoView({block:'nearest'})},has=NUT.some(([k])=>D[k]!=null);if(['pn','pg','dq','nq'].some(k=>D[k]!=null&&!(D[k]>0&&D[k]<1e5))||NUT.some(([k])=>D[k]!=null&&!(D[k]>=0&&D[k]<1e5)))return er('0보다 큰 숫자를 적어 주세요');if(has&&D.nq==null)return er('영양 정보의 기준량을 적어 주세요');if(D.c!=null&&D.s!=null&&D.s>D.c)return er('당류가 탄수화물보다 많아요. 포장지를 다시 봐 주세요');
    const I=okI(D);S.info||(S.info={});if(I)S.info[D.id]=I;else delete S.info[D.id];save();mealDraw();dtDraw()},ifdel:()=>{const f=IFD.id,o=S.info[f];delete S.info[f];save();mealDraw();dtDraw();say('제품 정보를 지웠어요',4500,()=>{S.info[f]=o;save();if(T){mealDraw();if(!$('sh').hidden)dtDraw()}})}
});
document.addEventListener('input',e=>{if(e.target.id!=='dt-n'||!T||!T.items[T.sel])return;const x=T.items[T.sel],v=e.target.value;if(v.trim())x.n=v;else delete x.n;T.dirty=1});
