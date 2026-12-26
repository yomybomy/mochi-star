/* 홈: 모찌의 하늘섬. 하늘, 구름, 먼 섬, 본섬, 물길, 나무, 집을 따로 그려 조금씩 다르게 움직인다 */
const IW=176,IH=190,IC0=[88,139],IRX=79,IRY=19,FL=147;
const part=()=>{const h=new Date().getHours();return h<5||h>=20?'night':h<9?'dawn':h<17?'day':'dusk'};
const SKY={dawn:['#8fc0f5','#c5c4fb','#ffc6da','#ffe6c4'],day:['#72b6f7','#9acdfb','#c6e2ff','#f8e0f6'],dusk:['#7d7be0','#c487dd','#ff9fb0','#ffd39a'],night:['#2b3580','#4a4fae','#8069c4','#cf98cf']};
const TINT={dawn:'rgba(255,180,170,.10)',day:null,dusk:'rgba(255,120,120,.15)',night:'rgba(38,40,140,.34)'};
let seed=7;const sr=()=>(seed=(seed*16807)%2147483647)/2147483647,srn=(a,b)=>a+sr()*(b-a);
const GR=['#e6f79c','#b9e36f','#86c95c','#569f52'],RK=['#efc4dc','#d399c9','#ac78b8','#825a9c','#5c4282'];
const tint=(c,t)=>{if(TINT[t]){const x=c.getContext('2d');x.globalCompositeOperation='source-atop';x.fillStyle=TINT[t];x.fillRect(0,0,c.width,c.height);x.globalCompositeOperation='source-over'}return c};
/* 떠 있는 땅: 위는 풀, 아래는 돌 조각 */
function land(b,cx,cy,rx,ry,dep,n){const P=[];for(let i=0;i<n;i++)P.push([cx+srn(-rx,rx),cy+srn(0,dep+ry),sr()]);
  for(let x=Math.ceil(cx-rx);x<=cx+rx;x++){const u=(x-cx)/rx,e=Math.sqrt(Math.max(0,1-u*u)),y0=Math.round(cy+ry*e),d=dep*Math.pow(1-Math.abs(u),.62)*(.86+.14*Math.sin(x*.9)+.1*Math.sin(x*.37+1)),yb=Math.round(cy+ry*e*.55+d);
    for(let y=Math.round(cy);y<yb;y++){let a=1e9,c=1e9,k=0;for(const p of P){const q=(p[0]-x)**2+((p[1]-y)*1.35)**2;if(q<a){c=a;a=q;k=p[2]}else if(q<c)c=q}const edge=Math.sqrt(c)-Math.sqrt(a)<1.1,t=(y-y0)/(yb-y0+1),v=Math.min(4,Math.max(0,Math.floor(t*2.6+k*1.5+(u>.35?.6:0)-(u<-.2?.4:0))));b.p(x,y,edge?RK[Math.min(4,v+1)]:RK[v])}
    const y1=Math.round(cy-ry*e);for(let y=y1;y<=y0;y++){const s=Math.sin(x*.21+y*.5)+Math.sin(x*.083-y*.33+2);b.p(x,y,s>1.05&&(x+y)&1?GR[0]:s<-1.1&&(x+y)&1?GR[2]:GR[1])}
    const dr=2+Math.round(Math.abs(Math.sin(x*.55)*2.4+Math.sin(x*1.7)*1.6)*(rx>40?1:.5));for(let y=0;y<dr;y++)b.p(x,y0+y,y===0?GR[1]:y<dr-1?GR[2]:GR[3]);if(y1<cy-2)b.p(x,y1,GR[0])}}
const flower=(b,x,y,c)=>b.p(x,y-1,c).p(x-1,y,c).p(x+1,y,c).p(x,y+1,c).p(x,y,'#fff3bd').p(x,y+2,GR[3]),tuftG=(b,x,y)=>b.p(x,y,GR[3]).p(x-1,y-1,GR[3]).p(x+1,y-1,GR[2]).p(x+1,y-2,GR[2]).p(x-2,y-2,GR[2]);
function islandArt(t){seed=11;return tint(paint(IW,IH,b=>{land(b,IC0[0],IC0[1],IRX,IRY,38,120);
  // 오솔길과 연못
  for(const[x,y,r]of[[136,137,4.6],[127,141,4.4],[117,144,4.8],[106,147,4.4]])b.part([[x,y,r,1.9]],['#fbf1e2','#eedfcd','#d3bfb0'],{g:1,h:1});
  b.part([[45,148,18,4.8]],['#569f52','#569f52','#569f52'],{flat:1}).part([[45,148.4,16.4,3.9]],['#d5f3ff','#7fd0f7','#4fabe3'],{g:2,h:1});
  for(const[x,y]of[[28,146],[61,150],[33,151]])b.part([[x,y,2.4,1.6]],['#efe6ec','#d3c2ce','#ab96ab'],{g:1,h:1});
  for(let i=0;i<34;i++){const a=srn(0,6.28),r=Math.sqrt(sr())*.92,x=Math.round(IC0[0]+IRX*r*Math.cos(a)),y=Math.round(IC0[1]+IRY*r*Math.sin(a));if((x>26&&x<66&&y>142)||(x>100&&x<142&&y>133&&y<150))continue;tuftG(b,x,y)}
  // 덩굴
  for(const[x,y,n]of[[24,157,9],[74,161,13],[103,161,10],[146,153,8]])for(let i=0;i<n;i++){const X=x+Math.round(Math.sin(i*.8)*1.2);b.p(X,y+i,GR[3]);if(i%3===1)b.p(X-1,y+i,GR[2]).p(X-1,y+i-1,GR[1]);if(i%3===2)b.p(X+1,y+i,GR[2])}
  // 울타리
  for(let x=4;x<9;x+=0)break;b.outline('#5b3f78')}),t)}
const treeTrunk=paint(60,72,b=>{b.part([[29,64,8,3]],['#569f52','#569f52','#569f52'],{flat:1});for(let y=34;y<65;y++){const w=y>58?5+(y-58)*.8:4+Math.abs(48-y)*.05;for(let x=-w;x<w;x++)b.p(29+x,y,x<-w*.4?'#dba377':x<w*.35?'#bd7d58':'#93583f')}for(let i=0;i<10;i++)b.p(28-i,44-i*.8,'#bd7d58').p(28-i,45-i*.8,'#93583f').p(31+i,41-i*.9,'#a9683f').p(31+i,42-i*.9,'#93583f');b.outline('#6d3f58')});
const treeTop=paint(64,56,b=>{const T=[['#6fbf6a','#54a45c','#3f8752','#326f49'],['#a2dd77','#7fc865','#58a95b','#3f8752'],['#d3f293','#aee06f','#83c960','#5dac59'],['#effcc0','#d3f293','#aee06f','#83c960']];
  b.part([[32,32,25,17],[15,33,12,11],[49,34,12,11],[32,20,18,14]],T[0]);for(const[x,y,rx,ry]of[[14,31,11,9],[49,32,11,9],[31,36,14,9],[22,20,12,10],[43,20,12,10],[33,13,12,9]])b.part([[x,y,rx,ry]],T[1],{g:2,h:3});for(const[x,y,rx,ry]of[[11,27,6.5,5],[27,29,8,5.6],[45,27,7,5],[20,15,7.5,5.6],[38,13,7,5.2]])b.part([[x,y,rx,ry]],T[2],{g:1,h:2});for(const[x,y]of[[9,25],[24,26],[42,24],[17,12],[35,10]])b.part([[x,y,3.4,2.2]],T[3],{g:1,h:1});
  seed=5;for(let i=0;i<60;i++){const x=srn(6,58)|0,y=srn(5,46)|0;if(b.d[y*64+x])b.p(x,y,i%2?'#effcc0':'#58a95b').p(x+1,y,i%2?'#c6ee84':'#3f8752')}
  for(const[x,y]of[[13,34],[25,37],[38,34],[52,36],[18,22],[31,23],[46,17],[29,10],[40,28]])b.p(x,y-1,'#ffd9e2').p(x-1,y,'#ffb0c4').p(x+1,y,'#ffd9e2').p(x,y+1,'#f58ba8').p(x,y,'#fff6d8');b.outline('#2c5f45')});
const houseArt=lit=>paint(46,56,b=>{b.part([[23,51,20,3.2]],['#569f52','#569f52','#569f52'],{flat:1});b.r(32,6,5,12,'#d8bfc4').r(35,6,2,12,'#b99ba6').r(31,5,7,2,'#efe0de');
  b.r(8,26,30,25,'#fdf5e8').r(8,26,5,25,'#fffdf6').r(33,26,5,25,'#e9d8cd').r(8,47,30,4,'#d9c3bb').r(8,26,30,2,'#dcc8c0');for(const x of[8,37])b.r(x,28,1,20,'#dba377');
  for(let i=0;i<20;i++){const w=8+i*.7;for(let x=0;x<w*2;x++){const X=23-w+x,c=(i%4===3)?'#c24f72':((x+(i>>2)*3)%6===0?'#d95f7f':i%4===0?'#ff9db0':'#f4778f');b.p(X,8+i,x<2?'#ffc6d0':x>w*2-3?'#c24f72':c)}}b.r(2,28,42,1,'#c24f72').r(2,27,42,1,'#ffc6d0');
  b.r(13,36,9,15,'#bd7d58').r(13,36,4,15,'#dba377').part([[17.4,36,4.6,3.6]],['#dba377','#bd7d58','#a9683f'],{flat:1}).p(20,44,'#fbe7b4').r(12,51,11,1,'#efe0de');
  b.r(26,33,9,9,'#dba377').r(27,34,7,7,lit?'#ffe9a6':'#a5dcff').r(30,34,1,7,'#dba377').r(27,37,7,1,'#dba377').p(28,35,'#fff').r(25,42,11,2,'#e6cfc2');[[26,'#ff9fb8'],[29,'#fff'],[32,'#b79cf2'],[34,'#ff9fb8']].forEach(([x,c])=>b.p(x,41,c).p(x,42,GR[2]));
  b.part([[23,17,3,3]],['#fdf5e8','#e9d8cd','#d9c3bb'],{g:1,h:1}).part([[23,17,1.7,1.7]],[lit?'#ffe9a6':'#a5dcff',lit?'#ffe9a6':'#a5dcff','#a5dcff'],{flat:1});b.part([[6,49,5,4],[40,49.4,4.6,3.6]],GR,{g:1,h:2});flower(b,5,47,'#fff');flower(b,41,48,'#ff9fb8');b.outline('#6d3f58')});
const isletA=paint(40,30,b=>{seed=3;land(b,20,11,15,4,13,16);b.part([[13,6,5,4.4]],['#d3f293','#93d267','#58a95b'],{g:1,h:2}).r(12,9,2,3,'#a9683f').part([[25,8.6,3.2,2.4]],GR,{g:1,h:1});b.outline('#6f5590')}),isletB=paint(28,22,b=>{seed=9;land(b,14,8,10,3,9,10);b.part([[15,4,3.4,3.4]],['#ffd9e2','#eec3cc','#d9a3b1'],{g:1,h:1}).r(14,6,2,3,'#a9683f');b.outline('#6f5590')});
const cloudS=[[1,64,26],[.72,46,20],[1.25,84,34]].map(([k,w,h])=>paint(w,h,b=>cl(b,w/2,h/2+2,k,['#ffffff','#ffffff','#f3f0f8','#e4e0ee'])));
const BALL=paint(15,15,b=>{b.part([[7.5,7.5,5.4,5.4]],['#ffffff','#ffe07a','#f2b53c'],{g:2,h:2}).r(7,2,2,11,'#ff7f9e').outline('#8f7484')});
const lampOn=()=>S.lamp??(part()==='night'||part()==='dusk');
const skyArt=t=>paint(IW,IH,b=>{grad(b,0,IH,SKY[t]);if(t==='night'){seed=21;for(let i=0;i<46;i++){const x=srn(2,174)|0,y=srn(3,120)|0;i%5?b.p(x,y,i%3?'#fff8e0aa':'#ffffff'):tw(b,[[x,y,'#fffbe6']])}b.part([[142,40,9,9]],['#fffbe8','#fdf0c4','#ecd79c'],{g:2,h:2});for(const[x,y]of[[139,38],[145,43],[143,36]])b.p(x,y,'#e6d09a').p(x+1,y,'#e6d09a')}else if(t!=='day'){const y=t==='dusk'?84:60;b.part([[146,y,9,9]],['#fff7dc','#fdeabb','#f8d8a0'],{flat:1})}});
let drops=[];
function homeDraw(dt=.03){const h=HM,x=h.x,m=h.m,p=part(),T=m.t,on=lampOn();if(h.bp!==p){h.bp=p;h.sky=skyArt(p);h.isl=islandArt(p);h.tt=tint(cpC(treeTop),p);h.tk=tint(cpC(treeTrunk),p);h.ia=tint(cpC(isletA),p);h.ib=tint(cpC(isletB),p);h.cs=cloudS.map(c=>tint(cpC(c),p));h.h0=tint(houseArt(0),p);h.h1=(c=>{const k=tint(cpC(c),p),q=k.getContext('2d');if(TINT[p]){q.fillStyle='#ffe9a6';q.fillRect(27,34,3,3);q.fillRect(31,34,3,3);q.fillRect(27,38,3,3);q.fillRect(31,38,3,3);q.fillRect(22,16,3,3)}return k})(houseArt(1));document.documentElement.style.setProperty('--sky',SKY[p][0])}
  const S1=calm?0:1,by=Math.round(Math.sin(T*.8)*1.6*S1),d=(i,X,Y)=>x.drawImage(i,Math.round(X),Math.round(Y));x.imageSmoothingEnabled=false;d(h.sky,0,0);skyBack(x);liveSky(x);
  const cx=(v,o,w)=>((o+T*v*S1)%(IW+w))-w;x.globalAlpha=.85;d(h.cs[1],cx(1.1,40,50),44);d(h.cs[1],cx(1.1,150,50),76);x.globalAlpha=1;
  d(h.ib,113,hop1('ib')+60+Math.sin(T*.7+2)*2*S1);d(h.ia,62,hop1('ia')+30+Math.sin(T*.6)*2.4*S1);d(h.cs[0],cx(2.2,96,70),34);d(h.cs[2],cx(1.7,10,90),92);
  d(h.isl,0,by);
  // 연못에서 흘러내리는 물
  const wy=151+by;for(let i=0;i<6;i++)for(let y=0;y<30;y++){const k=(y-T*26*S1+i*7)%9;x.fillStyle=y>22&&(i+y)%2?'rgba(255,255,255,0)':k>6||k<-2&&k>-4?'#f4fbff':i===0||i===5?'#6cc0ef':'#a9e0fb';if(y>16)x.globalAlpha=Math.max(0,1-(y-16)/14);x.fillRect(40+i,wy+y,1,1);x.globalAlpha=1}
  if(!calm)for(let i=0;i<5;i++){const k=(T*.9+i*.37)%1;x.globalAlpha=(1-k)*.7;x.fillStyle='#fff';x.fillRect(Math.round(43+Math.sin(i*5)*7*k),Math.round(wy+26+k*5),2,1)}x.globalAlpha=1;
  x.fillStyle='#ffffffb0';for(let i=0;i<3;i++){const X=34+i*8+Math.sin(T*.9+i*2)*3*S1;x.fillRect(Math.round(X),147+by+(i%2),5-i,1)}
  d(h.tk,3,72+by);d(h.tt,treeO(T),55+by+Math.sin(T*1.1)*.5*S1);d(on?h.h1:h.h0,122,84+by);liveHouse(x,by);
  if(on&&!calm||on){for(let i=0;i<4;i++){const k=((T*.22*S1+i*.25)%1);x.globalAlpha=(1-k)*.55;x.fillStyle='#fff';const r=2+k*3;x.fillRect(Math.round(156+Math.sin(k*5+i)*3),Math.round(87+by-k*24),r|0,r|0)}x.globalAlpha=1;if(TINT[p]){x.fillStyle='rgba(255,232,160,.16)';for(const r of[13,9,5]){x.beginPath();x.arc(152.5,121.5+by,r,0,7);x.fill()}}}
  const s=Math.max(8,17-m.y*.28),X=88+m.x.p;x.fillStyle='rgba(70,80,80,.2)';x.fillRect(Math.round(X-s),FL-1+by,Math.round(s*2),2);x.fillRect(Math.round(X+2-s),FL+1+by,Math.round(s*2-4),1);
  const b=h.ball,B=()=>{const yy=Math.round(b.gy-b.y)+by;x.fillStyle='rgba(70,80,80,.18)';x.fillRect(Math.round(b.x-5),b.gy+6+by,10,1);x.save();x.translate(Math.round(b.x)+.5,yy+.5);x.rotate(Math.round(b.a/(Math.PI/4))*Math.PI/4);x.drawImage(BALL,-7.5,-7.5);x.restore()};
  isleThings(x,by,()=>{x.save();x.translate(0,by);m.draw(x);x.restore()},{gy:b.gy,f:B});skyFront(x,dt);liveFront(x,by);
  drops=drops.filter(o=>(o.t+=.033)<3.4);drops.forEach(o=>{x.globalAlpha=Math.min(1,(3.4-o.t)*2);x.fillStyle=o.c;x.fillRect(Math.round(o.x+Math.sin(o.t*2.4+o.p)*5+o.t*3),Math.round(o.y+o.t*14),2,o.t*6%2>1?2:1)});x.globalAlpha=1;
  const L=Math.round((X-20)/IW*1000)/10;if(h.L!==L){h.L=L;h.hit.style.left=L+'%';$('talk').style.left=clamp(X/IW*100,24,76)+'%'}}
const cpC=c=>{const k=document.createElement('canvas');k.width=c.width;k.height=c.height;k.getContext('2d').drawImage(c,0,0);return k};
const petals=n=>{for(let i=0;i<n;i++)drops.push({x:rnd(8,54),y:rnd(72,98),t:rnd(-.6,0),p:rnd(0,6),c:['#ffd5e0','#ff9fb8','#c6ee84'][i%3]})};
