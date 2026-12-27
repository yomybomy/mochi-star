/* 기록을 먼저 연 다음 앱을 시작한다. 기록을 열지 못했는데 빈 앱이 켜져서 덮어쓰는 일을 막는다 */
(()=>{const FILES=['mochi','scenes','wish','food','detail','est','island','shop','home','log','meal','snack','sweet','look','life','gift','cal','garden','cheer','kitchen','live','store','pwa'];
const LSK='mochi-star';let ls=null;try{ls=JSON.parse(localStorage.getItem(LSK))}catch(e){}
window.MDB=new Promise((ok,no)=>{try{const r=indexedDB.open('mochi-star',1);r.onupgradeneeded=()=>{for(const n of['ph','kv','snap'])if(!r.result.objectStoreNames.contains(n))r.result.createObjectStore(n)};r.onsuccess=()=>{const d=r.result;d.onversionchange=()=>d.close();ok(d)};r.onerror=()=>no(r.error);r.onblocked=()=>{window.MBLOCK=1}}catch(e){no(e)}});
const get=k=>MDB.then(d=>new Promise((ok,no)=>{const r=d.transaction('kv').objectStore('kv').get(k);r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)}));
const FAIL='기록을 열지 못했어요. 기록을 지키려고 앱을 시작하지 않았어요. 다시 열어 주세요.';
let on=0,bad=0;const run=(kv,mt)=>{if(on)return;const a=kv&&kv.s&&kv.s.v===1?kv.s:null,b=ls&&ls.v===1?ls:null;if(kv&&!a&&!b){bad=1;return msg(FAIL)}on=1;document.getElementById('wait')?.remove();window.BOOT={s:a&&b?((b.rv||0)>=(a.rv||0)?b:a):a||b,base:a,mt:mt||null};
  let i=0;const nx=()=>{if(i>=FILES.length)return start();const e=document.createElement('script');e.src='js/'+FILES[i++]+'.js';e.onload=nx;e.onerror=()=>msg('앱 파일을 다 불러오지 못했어요.');document.body.append(e)};nx()};
const msg=t=>{let e=document.getElementById('wait');if(!e){e=document.createElement('div');e.id='wait';document.body.append(e)}e.innerHTML='';const p=document.createElement('p');p.textContent=t;const b=document.createElement('button');b.className='btn go';b.textContent='다시 열기';b.onclick=()=>location.reload();e.append(p,b)};
Promise.all([get('state'),get('mt')]).then(([s,m])=>run(s,m)).catch(()=>{if(on)return;
  // 기록을 못 읽었고 사본도 없으면 빈 앱을 켜지 않는다. 켜면 다음에 빈 기록이 진짜 기록을 덮는다
  ls&&ls.v===1?run(null,null):(bad=1,msg(FAIL))});
setTimeout(()=>{if(on||bad)return;if(ls&&ls.v===1)run(null,null);else msg(window.MBLOCK?'다른 창에 열린 앱을 닫아 주세요. 닫으면 이어서 열려요.':'기록을 여는 데 시간이 걸리고 있어요.')},3500)})();
