/* 기쁜 순간: 꼬마 모찌의 별 배달과 이번 주 메달 알림. 별 개수는 star1에서 이미 저장했고, 여기서는 보여 주기만 한다 */
let DLV=[],dlvTop=0;
const dlvC=id=>DFA[hsh(id)%6][0],dlvEnd=o=>{if(o.end)return;o.end=1;clearTimeout(o.tm);o.land()};
/* 섬이 보일 때만 배달한다. 못 하면 0을 돌려주고 별은 예전처럼 곧장 날아간다 */
function dlvGo(id,from,ok,land){if(calm||!HM||T||WR||won||!(wide()||S.tab==='home')||DLV.length>2)return 0;const R0=()=>HM.c.getBoundingClientRect(),st=$('hstage').getBoundingClientRect();if(st.bottom<240&&!dlvTop)return 0;
  const mx=88+HM.m.x.p,f=dfL.find(q=>q.id===id),L=!DLV.some(o=>o.x<mx),X=f&&Math.abs(f.x-mx)>50?f.x:f?(f.x<mx?mx-58:mx+54):L?mx-58:mx+54,[x,y]=mnFix(X,150);
  const o={id,x,y,h:0,v:0,s:0,t:0,z:0,c:dlvC(id),ok,land,go:0,end:0},at=()=>{const r=R0(),z=r.width/IW;return{x:r.x+o.x*z,y:r.y+(o.y-24)*z}},b=at();DLV.push(o);
  arc(from,b,()=>{o.s=1;o.t=0;mnHop(o,72)},560,()=>Object.assign(b,at()),1);o.tm=setTimeout(()=>{dlvEnd(o);DLV=DLV.filter(q=>q!==o)},6000);return 1}
/* 0 나와서 기다림, 1 별을 이고 깡충깡충, 2 모찌에게 건넴, 3 섬에 남거나 총총 사라짐 */
function dlvStep(dt){if(!DLV.length)return;const m=HM.m,mx=88+m.x.p;DLV=DLV.filter(o=>{o.t+=dt;o.z=Math.min(1,o.z+dt*4);if(o.h>0||o.v>0){o.h+=o.v*dt;o.v-=310*dt;if(o.h<=0){o.h=0;o.v=0}}
  if(o.s===1){const sd=o.x<mx?-1:1,d=mx+sd*27-o.x;if(Math.abs(d)>1.5){o.x+=Math.sign(d)*Math.min(Math.abs(d),40*dt);if(o.h<=0){o.h=.1;o.v=46}}else if(o.h<=0){o.s=2;o.t=0;mnHop(o,64);const r=HM.c.getBoundingClientRect(),z=r.width/IW,p=$('n-deco').parentNode.querySelector('img').getBoundingClientRect();
      if(o.ok()){if(!m.act){m.jump(56);m.gaze={x:sd*.8,y:.2,lean:1};setTimeout(()=>{if(HM.go==null)m.gaze=null},900)}m.blush=.8;if(!$('talk').classList.contains('on')||m.act?.n==='joy')talk(pick(['꼬마야, 고마워','별이 따끈따끈해','조심조심 잘 왔네']),2);lpz(mx+sd*8,112,8,['#ffffff','#cdbcf6','#fff3b0'],{s:20,u:24,g:20,l:1});
        arc({x:r.x+(mx+sd*8)*z,y:r.y+112*z},{x:p.x+13,y:Math.max(24,p.y+13)},()=>dlvEnd(o),520,null,1)}else dlvEnd(o)}}
  else if(o.s===2&&o.t>1){const f=dfL.filter(q=>q.d).slice(0,5).find(q=>q.id===o.id);if(f&&!MN[o.id]){MN[o.id]={x:o.x,y:o.y,h:0,v:0,gl:1.5,w:1.2,bl:2,c:o.c};DFS[o.id]=1;return false}o.s=3;o.t=0;mnHop(o,60)}
  else if(o.s===3){o.x=clamp(o.x+(o.x<mx?-34:34)*dt,14,160);if(o.h<=0){o.h=.1;o.v=42}if(o.t>.9){lpz(o.x,o.y-10,7,['#ffffff','#ffe3ea',o.c],{s:14,u:16,g:16});return false}}
  return true})}
const dlvThings=(x,by)=>DLV.map(o=>[o.y+.2,()=>{const X=Math.round(o.x),Y=Math.round(o.y-o.h)+by,k=o.z;x.fillStyle='rgba(50,60,70,.17)';x.fillRect(X-5,Math.round(o.y)+by-1,11,2);const w=Math.round(19*k),h=Math.round(20*k);x.drawImage(mnArt(o.c,o.s===1?'open':'happy',o.s<2?1:0),X-(w>>1),Y+1-h,w,h);if(o.s===1){x.drawImage(dImg,X-8,Y-33+(o.h>4?-1:0),16,16)}}]);

/* 이번 주 메달을 새로 받은 순간 한 번만 보여 준다. 취소했다 다시 해도 같은 주에는 되풀이하지 않는다 */
let MDV=null,MDQ=[],mdT=0,mdC=0;const mdNow=()=>{const W=wkOf(today());return{w:W[0],M:WM.map(m=>W.some(m[2]))}};
const MDK='mochi-star-medal',mdKeep=()=>{try{localStorage.setItem(MDK,JSON.stringify(MDV))}catch(e){}},mdBase=()=>{if(MDV)return;MDV=mdNow();try{const o=JSON.parse(localStorage.getItem(MDK));if(o&&o.w===MDV.w&&Array.isArray(o.M))MDV.M=MDV.M.map((v,i)=>v||o.M[i]===true)}catch(e){}},mdSoon=()=>{clearTimeout(mdC);mdC=setTimeout(mdCheck,260)};
function mdCheck(){if(!MDV)return mdBase();const n=mdNow();if(n.w!==MDV.w)MDV={w:n.w,M:WM.map(()=>false)};n.M.forEach((v,i)=>{if(v&&!MDV.M[i]){MDV.M[i]=true;MDQ.push(i)}});if(MDQ.length)mdKeep();if(MDQ.length&&!mdT)mdT=setTimeout(mdShow,calm?200:900)}
const mdBusy=()=>!$('sh').hidden||T||WR||won||busy||drag||!$('gfp').hidden||DLV.some(o=>!o.end)||['INPUT','TEXTAREA'].includes(document.activeElement?.tagName);
/* 섬이 보이면 모찌를 가리지 않게 그 아래에 띄운다 */
function mdPut(c){c.style.cssText='';if(!wide()&&S.tab!=='home')return;c.style.cssText='position:absolute;left:8px;top:0';const r=$('hstage').getBoundingClientRect(),y=clamp(r.bottom-6,12,Math.max(12,innerHeight-c.offsetHeight-(wide()?16:96)));if(r.bottom<60)return c.style.cssText='';c.style.cssText=`position:absolute;top:${y}px;width:${c.offsetWidth}px;left:${clamp(r.x+r.width/2-c.offsetWidth/2,8,innerWidth-c.offsetWidth-8)}px`}
function mdShow(){mdT=0;if(!MDQ.length)return;if(mdBusy()||document.hidden)return mdT=setTimeout(mdShow,500);const now=mdNow(),L=MDQ.splice(0).filter(i=>now.M[i]);if(!L.length)return;const e=$('mdp'),n=now.M.filter(Boolean).length;
  e.innerHTML=`<div class="mdc"><div class="mdr">${L.map((i,j)=>`<span class="md0" style="animation-delay:${j*.12}s"><img src="${medalImg('m')}" alt=""><img src="${icon(WM[i][0])}" alt=""></span>`).join('')}</div><b>${L.map(i=>WM[i][1]).join('·')} 메달이 반짝!</b><small>${n===WM.length?'이번 주 메달을 다 모았어요':`이번 주 메달 ${n}개째`}</small></div>`;
  e.hidden=false;e.classList.remove('in');void e.offsetWidth;e.classList.add('in');mdPut(e.firstChild);if(!calm){const b=e.firstChild.getBoundingClientRect();confetti(b.x+b.width/2,b.y+b.height*.4,n===WM.length?40:20)}if((wide()||S.tab==='home')&&HM&&!HM.m.act){HM.go=null;HM.m.do('joy')}clearTimeout(mdShow.t);mdShow.t=setTimeout(()=>{e.hidden=true},3000)}

/* 꼬마를 누르면 꼬마가 직접 말한다. 말풍선은 꼬마 머리 위를 따라다닌다 */
let MSY=null;const mnSay=(id,t)=>{const e=$('mtalk');MSY={id,t:2.4};e.textContent=t;e.hidden=false;$('talk').classList.remove('on');talkT=Math.max(talkT,5);mnTalk(0)};
function mnTalk(dt){if(!MSY)return;const e=$('mtalk'),o=DLV.find(q=>q.id===MSY.id)||MN[MSY.id];if((MSY.t-=dt)<=0||!o){MSY=null;e.hidden=true;return}const r=HM.c.getBoundingClientRect(),s=e.offsetParent.getBoundingClientRect(),z=r.width/IW,w=e.offsetWidth/2,X=r.x-s.x+o.x*z,x=clamp(X+(o.x<88+HM.m.x.p?-1:1)*(w-16),w+6,s.width-w-6);e.style.left=x+'px';e.style.top=r.y-s.y+(o.y-o.h-(o.s===1?34:20))*z-5+'px';e.style.setProperty('--tx',clamp(X-x,12-w,w-12)+'px')}
