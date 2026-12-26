/* 살아 움직이는 모찌: 귀·새싹·머리·몸·앞발·발을 매 프레임 따로 그린다.
   각 부위는 스프링으로 이어져 있어 뛰면 귀와 새싹이 조금 늦게 따라온다. */
const hx={};const C32=c=>hx[c]??(hx[c]=c.length===4?C32('#'+c[1]+c[1]+c[2]+c[2]+c[3]+c[3]):c.length>7?(parseInt(c.slice(7),16)<<24|parseInt(c.slice(5,7),16)<<16|parseInt(c.slice(3,5),16)<<8|parseInt(c.slice(1,3),16))>>>0:(255<<24|parseInt(c.slice(5,7),16)<<16|parseInt(c.slice(3,5),16)<<8|parseInt(c.slice(1,3),16))>>>0);
class Buf{
  constructor(w,h){this.w=w;this.h=h;this.im=new ImageData(w,h);this.d=new Uint32Array(this.im.data.buffer);this.m=new Uint8Array(w*h);this.cv=document.createElement('canvas');this.cv.width=w;this.cv.height=h;this.cx=this.cv.getContext('2d')}
  clear(){this.d.fill(0);return this}
  p(x,y,c){x=Math.round(x);y=Math.round(y);if(x>=0&&y>=0&&x<this.w&&y<this.h)this.d[y*this.w+x]=C32(c);return this}
  r(x,y,w,h,c){x=Math.round(x);y=Math.round(y);for(let j=0;j<h;j++)for(let i=0;i<w;i++)this.p(x+i,y+j,c);return this}
  s(x,y,rows,pal){x=Math.round(x);y=Math.round(y);for(let j=0;j<rows.length;j++)for(let i=0;i<rows[j].length;i++){const c=pal[rows[j][i]];if(c)this.p(x+i,y+j,c)}return this}
  // sh: [중심x,중심y,반지름x,반지름y,회전]. c: [빛,바탕,그늘,깊은그늘]. o.in: 다른 부위와 겹친 경계선
  part(sh,c,o={}){const W=this.w,H=this.h,m=this.m;let a=W,b=H,e=0,f=0;for(const s of sh){const R=Math.max(s[2],s[3])+1;a=Math.min(a,s[0]-R);b=Math.min(b,s[1]-R);e=Math.max(e,s[0]+R);f=Math.max(f,s[1]+R)}
    a=Math.max(0,Math.floor(a)-4);b=Math.max(0,Math.floor(b)-5);e=Math.min(W-1,Math.ceil(e)+4);f=Math.min(H-1,Math.ceil(f)+5);if(e<a||f<b)return this;
    for(let y=b;y<=f;y++)m.fill(0,y*W+a,y*W+e+1);
    for(const[cx,cy,rx,ry,r=0]of sh){const k=Math.cos(r),s=Math.sin(r),R=Math.max(rx,ry)+1;for(let y=Math.max(b,Math.floor(cy-R));y<=Math.min(f,cy+R);y++)for(let x=Math.max(a,Math.floor(cx-R));x<=Math.min(e,cx+R);x++){const X=x+.5-cx,Y=y+.5-cy,u=(X*k+Y*s)/rx,v=(Y*k-X*s)/ry;if(u*u+v*v<=1)m[y*W+x]=1}}
    const M=(x,y)=>x>=a&&y>=b&&x<=e&&y<=f&&m[y*W+x],K=c.map(C32),I=o.in?C32(o.in):0,g=o.g??2,h=o.h??3,old=o.in?this.d.slice():null;
    for(let y=b;y<=f;y++)for(let x=a;x<=e;x++)if(m[y*W+x]){let v=K[1];if(!o.flat){if(!M(x-g,y-g))v=K[0];if(!M(x+g,y+h))v=K[2];if(K[3]&&!M(x+1,y+(h>2?2:1)))v=K[3]}
      if(I&&((!M(x-1,y)&&x>0&&old[y*W+x-1])||(!M(x+1,y)&&x<W-1&&old[y*W+x+1])||(!M(x,y-1)&&y>0&&old[(y-1)*W+x])||(!M(x,y+1)&&y<H-1&&old[(y+1)*W+x])))v=I;this.d[y*W+x]=v}
    return this}
  outline(c){const W=this.w,H=this.h,k=C32(c),o=this.d.slice();for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x;if(!o[i]&&((x&&o[i-1])||(x<W-1&&o[i+1])||(y&&o[i-W])||(y<H-1&&o[i+W])))this.d[i]=k}return this}
  canvas(){this.cx.putImageData(this.im,0,0);return this.cv}
}
const FUR=['#ffffff','#fffbf7','#fdebea','#f3d2d9'],EARC=['#ffffff','#fff7f3','#fbe4e4','#efcad3'],LINE='#bd8d9b',SOFT='#ebccd4',EYE='#573a48',EYE2='#a5738d',BL='#ffbfca',BL2='#ff9fb3',PINK='#ffd6dc',PINK2='#ffc3ce';
/* 생김새 세 가지. 움직임은 같고 머리·귀·눈 모양만 다르다. ex,ey: 눈 위치, cx,cy: 볼, my: 코 */
const LOOKS=[
 {n:'초롱초롱',head:[[0,-17,20,14.6],[-8,-11.5,13.6,10.6],[8,-11.5,13.6,10.6]],tf:[[-5,-31,3],[0,-32.2,3.2],[5,-31,3]],top:-33,ear:{x:18.4,y:-23,R:[4.6,5.4,6.3,5.6],L:[3,5.6,6,4.8],o:.42},ex:9,ey:-12.5,cx:12.8,cy:-6.4,my:-8.2,
  eye:[' eeeee ','ewwweee','ewwweee','ewweeee','eeeeeee','eemmwwe','emmmwwe',' emmme '],happy:[' eeeee ','ee   ee','e     e'],shut:['e     e','ee   ee',' eeeee '],mouth:['e  e  e',' ee ee ']},
 {n:'콩눈',head:[[0,-13.4,22.6,12.8],[0,-18,18.4,13.4]],tf:[[-3,-31,2.6],[2,-31.6,2.6]],top:-32,ear:{x:17.6,y:-23.5,R:[4.8,5.8,6.6,5.8],L:[3,5,5,3.8],o:.55},ex:10.4,ey:-11,cx:13.4,cy:-6.2,my:-8.6,
  eye:[' eee ','ewwee','ewwee','eeeee','eeeee',' eee '],happy:[' eee ','e   e'],shut:['e   e',' eee '],mouth:['e  e  e',' ee ee ']},
 {n:'솜사탕',head:[[0,-16,18.6,14],[0,-11,19,9.6]],tf:[[-17,-18,5],[17,-18,5],[-18.6,-10,5],[18.6,-10,5],[-12.6,-25.6,5.6],[12.6,-25.6,5.6],[-5,-29.6,5.4],[5,-29.6,5.4],[-13,-4.4,4.6],[13,-4.4,4.6]],top:-34,ear:{x:19.6,y:-22,R:[4.8,6,7,6.2],L:[3,6,6.6,5.4],o:.4},ex:8.6,ey:-11.6,cx:12.4,cy:-6,my:-7.6,
  eye:['  eee ',' ewwee','eewwee','eeeeee','ewmmee','emmme '],flip:1,eyeR:[' eee  ','eewwe ','eewwee','eeeeee'],happy:[' eeee ','ee  ee','e    e'],shut:['e    e','ee  ee',' eeee '],mouth:['e   e',' eee ']}];
const spring=(k,d,p=0)=>({p,v:0,t:p,k,d});
const stepS=(s,dt)=>{s.v+=((s.t-s.p)*s.k-s.v*s.d)*dt;s.p+=s.v*dt};
const rnd=(a,b)=>a+Math.random()*(b-a),clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),ease=t=>t<.5?2*t*t:1-(2-2*t)**2/2;

class Mochi{
  constructor(w=104,h=96,floor=88){this.b=new Buf(w,h);this.w=w;this.h=h;this.cx=w/2;this.floor=floor;this.t=rnd(0,9);
    this.y=0;this.vy=0;this.x=spring(90,14);this.sq=spring(260,15);this.tilt=spring(70,9);this.lean=spring(60,11);this.lx=spring(80,14);this.ly=spring(80,14);
    this.eL=spring(75,6.5);this.eR=spring(64,5.8);this.cL=spring(50,5);this.cR=spring(46,4.6);this.sp=spring(95,4.6);this.pL=spring(150,15);this.pR=spring(140,14);this.pr=spring(80,7);
    this.blush=0;this.eye='open';this.mouth='smile';this.blinkAt=rnd(1,4);this.blinkT=0;this.nextIdle=rnd(1.5,3.5);this.twitchAt=rnd(1,3);this.act=null;this.held=null;this.theme='star';this.look=0;this.grow=0;this.gaze=null;this.pet=0;this.sleep=0;this.onfx=()=>{};this.calm=false;this.taps=[]}
  jump(v=95){if(this.y<=0.5){this.sq.v-=6;this.vy=v;this.y=.6}}
  do(n,o={}){this.act={n,t:0,...o}}
  // 쓰다듬기: 손이 머리 위에서 움직인 거리만큼 기분이 좋아진다
  stroke(d){this.pet=Math.min(1.6,this.pet+d*.012);this.sleep=0;if(this.act&&['yawn','doze','look','tilt','fidget'].includes(this.act.n))this.act=null}
  tapHead(){this.pet=Math.max(this.pet,1.1);this.tilt.v+=rnd(-1,1)>0?2.4:-2.4;this.onfx('heart',1)}
  tapBody(){if(this.act&&this.act.n==='excited'){this.onfx('heart',1);return}const n=performance.now();this.taps=this.taps.filter(x=>n-x<1500);this.taps.push(n);this.sleep=0;if(this.taps.length>=4){this.taps=[];this.do('excited');this.onfx('heart',4)}else{this.act=null;this.jump(88);this.blush=Math.max(this.blush,.4)}}
  idle(dt){ // 정해진 순서 없이, 매번 다른 간격으로
    this.nextIdle-=dt;if(this.nextIdle>0||this.act||this.gaze||this.held||this.pet>0)return;const r=Math.random();
    if(r<.24)this.do('tilt',{d:Math.random()<.5?-1:1,l:rnd(1.1,2)});else if(r<.5)this.do('look',{a:rnd(-1,1)>0?1:-1,l:rnd(1.6,2.8)});else if(r<.7)this.do('fidget',{l:rnd(1,1.7)});else if(r<.82)this.do('hop');else if(r<.92)this.do('yawn');else this.do('doze',{l:rnd(3.2,5)});
    this.nextIdle=rnd(1.2,5.2)}
  step(dt){dt=Math.min(.05,dt);const T=this.t+=dt,a=this.act;this.eye='open';this.mouth='smile';
    this.sip=clamp((this.sip||0)+(a&&((a.n==='sip'&&a.t<1.3)||a.n==='eat')?dt*7:-dt*7),0,1);let ex=0,spread=0,pawL=0,pawR=0,tilt=0,lx=0,ly=0,sway=0,pr=Math.sin(T*1.7)*.05;
    if(!this.calm)this.idle(dt);
    if(this.gaze){lx=this.gaze.x;ly=this.gaze.y;tilt=this.gaze.x*.13;sway=this.gaze.x*(this.gaze.lean??1.2)}
    if(a){a.t+=dt;const t=a.t,end=()=>{this.act=null};
      if(a.n==='tilt'){tilt=a.d*.2;lx=a.d*.35;if(t>a.l)end()}
      else if(a.n==='look'){const q=t/a.l;lx=q<.45?a.a:q<.55?0:-a.a;ly=q<.45?-.2:.15;tilt=lx*.06;if(q>=1)end()}
      else if(a.n==='fidget'){pawL=.16+Math.sin(t*15)*.16;pawR=.16-Math.sin(t*15)*.16;ly=.5;if(t>a.l)end()}
      else if(a.n==='hop'){if(!a.j){a.j=1;this.jump(48)}if(t>.7)end()}
      else if(a.n==='yawn'){const q=t/2.1;this.eye='shut';this.mouth=q>.15&&q<.75?'yawn':'smile';tilt=Math.sin(q*3.1)*-.09;ly=-.7*Math.sin(q*3.1);spread=.35*Math.sin(q*3.1);pawR=q>.2&&q<.75?.52:0;if(q>=1)end()}
      else if(a.n==='doze'){this.eye=t>.5?'shut':'half';tilt=.07+Math.abs(Math.sin(t*1.5))*.1;ly=.75;this.mouth='flat';if(t>a.l){end();this.sq.v+=2;this.eL.v+=6;this.eR.v-=6}}
      else if(a.n==='sip'){this.eye=t>.25&&t<1.25?'shut':'happy';tilt=-.05*Math.sin(Math.min(1,t/1.3)*3.1);ly=-.5*Math.sin(Math.min(1,t/1.3)*3.1);spread=.12;if(t>1.3&&!a.j){a.j=1;this.blush=.7;this.jump(42)}if(t>1.75)end()}
      else if(a.n==='eat'){const K=a.k;if(K==='hot'&&!a.b){this.eye='shut';this.mouth='open';ly=.55;lx=0;a.up=0;tilt=Math.sin(t*3)*.03;this.puff=1;if(t>.95){a.b=1;a.t=0;this.puff=0}return this.fin(dt,{ex,spread:.1,pawL,pawR,tilt,lx,ly,sway,pr})}const q=(t%.7)/.7;this.eye='happy';this.mouth=q<.5?'open':'flat';this.blush=1;ly=.35;spread=.12;tilt=Math.sin(t*5)*.04;a.up=q<.4?1:0;if(K==='drink'){this.mouth='flat';this.eye=t<2.2?'shut':'happy';ly=-.45*Math.sin(Math.min(1,t/2.2)*3.1);tilt=-.05;a.up=0}else if(K==='crunch'){this.mouth=(t*4.4%1)<.5?'open':'flat';if(!this.calm&&(a.c||0)<t){a.c=t+.23;this.eL.v+=1.6;this.eR.v-=1.6}}else if(K==='sweet'){sway=Math.sin(t*5)*3;tilt=Math.sin(t*5)*.12;spread=.3;if(!a.h&&t>1.2){a.h=1;this.onfx('heart',2)}}else if(K==='sour'&&t>.7&&t<1.9){this.eye='shut';this.mouth='flat';ex=-1.5;if(!this.calm)lx=Math.sin(t*46)*.35;spread=.45}else if(K==='spicy'&&t>.9){this.eye=t<2?'shut':'happy';this.mouth='open';spread=.3+.12*Math.sin(t*16);if(!a.h){a.h=1;this.onfx('dust',1)}}if(t>2.95){this.food=null;end();this.jump(84);this.onfx('heart',4)}}
      else if(a.n==='write'){pawR=.2+Math.sin(t*16)*.1;ly=.8;lx=.3+Math.sin(t*5)*.2;tilt=.06;if(t>a.l)end()}
      else if(a.n==='squat'){pawL=pawR=.42;ex=5*Math.abs(Math.sin(t*5.2));this.mouth='open';this.blush=Math.max(this.blush,.5);if(t>a.l)end()}
      else if(a.n==='joy'){pawL=pawR=1;spread=.55;this.eye='happy';this.mouth='open';this.blush=1;if(a.j===undefined||(a.j<2&&this.y<=0&&t>a.j*.52)){a.j=(a.j||0)+1;this.jump(92)}if(t>1.5)end()}
      else if(a.n==='wait'){lx=a.x;ly=a.y;pawL=pawR=.7;spread=.25;this.mouth='open';if(t>2)end()}
      else if(a.n==='catch'){pawL=pawR=1;spread=1.45;this.eye='happy';this.mouth='open';this.blush=1;if(!a.j){a.j=1;this.jump(128)}if(t>.95&&a.j===1&&this.y<=0){a.j=2;this.jump(66)}if(t>1.7)end()}
      else if(a.n==='excited'){pawL=.5+.5*Math.sin(t*17);pawR=.5-.5*Math.sin(t*17);spread=.7+.3*Math.sin(t*13);tilt=Math.sin(t*11)*.12;this.eye='happy';this.mouth='open';this.blush=1;if(this.y<=0&&t<1.6)this.jump(70);if(t>1.9)end()}
      else if(a.n==='party'){const q=t%1.2;pawL=.5+.5*Math.sin(t*10.4);pawR=.5-.5*Math.sin(t*10.4);sway=Math.sin(t*5.2)*5;tilt=Math.sin(t*5.2)*.17;spread=.9+.5*Math.sin(t*10.4);this.eye='happy';this.mouth='open';this.blush=1;pr=Math.sin(t*10.4)*.3;if(this.y<=0&&q<.1)this.jump(108);if(t>(a.l||4.6))end()}
    }
    if(this.held){lx=this.held.x;ly=this.held.y;tilt=this.held.x*.1}
    if(this.pet>0){this.pet-=dt*.75;this.eye='happy';this.blush=Math.min(1,this.blush+dt*4);tilt+=Math.sin(T*6)*.05;spread+=.12;if(this.hug){this.eye='shut';pawL=pawR=.35}}
    if(this.eye==='open'){this.blinkAt-=dt;if(this.blinkAt<0){this.blinkT=.13;this.blinkAt=Math.random()<.18?.28:rnd(3,6)}if(this.blinkT>0){this.blinkT-=dt;this.eye=this.blinkT>.09||this.blinkT<.03?'half':'shut'}}
    this.twitchAt-=dt;if(this.twitchAt<0&&!this.calm){const e=Math.random()<.5?this.eL:this.eR;e.v+=rnd(2.2,5);if(Math.random()<.35)this.sp.v+=rnd(-5,5);this.twitchAt=rnd(1.1,4.6)}
    this.fin(dt,{ex,spread,pawL,pawR,tilt,lx,ly,sway,pr})}
  fin(dt,{ex,spread,pawL,pawR,tilt,lx,ly,sway,pr}){const T=this.t;
    // 뜀뛰기
    const v0=this.vy;if(this.y>0||this.vy>0){this.vy-=310*dt;this.y+=this.vy*dt;if(this.y<=0){this.y=0;this.sq.v+=clamp(-this.vy*.42,0,46);this.eL.v-=this.vy*.012;this.vy=0;if(v0<-60)this.onfx('dust',1)}}
    const breath=Math.sin(T*2.1)*.45;this.sq.t=breath+ex+(this.y>1?-clamp(Math.abs(this.vy)*.02,0,2):0);
    this.tilt.t=tilt;this.lx.t=lx;this.ly.t=ly;this.lean.t=sway;this.pL.t=pawL;this.pR.t=pawR;this.pr.t=pr;
    const dr=clamp(-this.vy*.0085,-.75,1.05);this.eL.t=spread+dr+Math.sin(T*1.3)*.035-tilt*.4;this.eR.t=spread+dr+Math.sin(T*1.13+1.4)*.035+tilt*.4;
    this.cL.t=clamp(-this.vy*.006,-.5,.6)+(spread>.9?-.18:0);this.cR.t=this.cL.t;
    this.sp.t=Math.sin(T*1.9)*.09-this.lean.v*.012-this.tilt.v*.1;
    [this.x,this.sq,this.tilt,this.lean,this.lx,this.ly,this.eL,this.eR,this.cL,this.cR,this.sp,this.pL,this.pR,this.pr].forEach(s=>stepS(s,dt));
    this.sq.p=clamp(this.sq.p,-4,7);this.blush=Math.max(this.pet>0?.8:.0,this.blush-dt*.35)}
  // 머리 기준점(목)에서 회전한 좌표
  hp(x,y){const a=this._a,c=Math.cos(a),s=Math.sin(a);return[this._hx+x*c-y*s,this._hy+x*s+y*c]}
  draw(ctx){const b=this.b.clear(),q=this.sq.p,F=this.floor-Math.round(this.y),X=this.cx+Math.round(this.x.p),ln=this.lean.p,lx=this.lx.p,ly=this.ly.p,th=THEME[this.theme]||{draw(){}},K=LOOKS[this.look]||LOOKS[0],wid=1+q*.022;
    const up=this.y>3?1:0;
    // 발과 꼬리
    b.part([[X+10.6+ln*.2,F-7+q*.3,3.4,3.2]],FUR,{g:1,h:2});
    // 몸: 머리보다 작고 날씬하게
    const by=F-9.6+q*.55;b.part([[X+ln*.35,by+2.2,10*wid,7.8-q*.3],[X+ln*.6,by-3.6+q*.2,7.8,6]],FUR,{in:SOFT});
b.part([[X-5,F-1.8+up*.6,3.9,2.7,up*.25],[X+5,F-1.8+up*.6,3.9,2.7,-up*.25]],FUR,{g:1,h:2,in:SOFT});
    this._a=this.tilt.p+ln*.012;this._hx=X+ln*.85;this._hy=F-13.6+q*1.15-Math.max(0,-q)*.3;
    const P=(x,y)=>this.hp(x,y),hx=this._hx,hy=this._hy;
    // 앞발: 0 가슴 앞, 1 번쩍
    const paw=(s,v)=>{const a=clamp(v,-.2,1.12),e=a*a*(3-2*a);return[X+s*(3.7+e*17)+ln*(.5+e*.4),by-1.4-e*12.5+Math.sin(a*3.1)*-1.5,s]};
    const k0=this.sip||0,sipAt=(p,s)=>[p[0]*(1-k0)+(hx+s*(this.food?9:5.4)+lx*2)*k0,p[1]*(1-k0)+(hy-(this.food?-2:3.4))*k0,s],pl=sipAt(paw(-1,this.pL.p),-1),pr=sipAt(paw(1,this.pR.p),1),down=this.pL.p<.6||this.pR.p<.6;
    
    // 귀: 세 마디로 이어져 끝이 더 늦게 따라온다
    const ear=(s,e,c)=>{const o=P(s*K.ear.x-lx*.9,K.ear.y+ly*.4),A=[];let a=e.p*.95+this._a*-s*.25+K.ear.o,x=o[0],y=o[1];const {R,L}=K.ear;A.push([x,y,4.6,4.4]);for(let i=0;i<4;i++){a+=i?c.p*.28+e.v*-.004-(i===1?K.ear.o*.5:K.ear.o*.3)*(1-clamp(e.p,0,1)):0;x+=s*Math.sin(a)*L[i];y+=Math.cos(a)*L[i];A.push([x,y,R[i],R[i]+.9,s*-a])}return A};
    const EL=ear(-1,this.eL,this.cL),ER=ear(1,this.eR,this.cR),back=this.eL.p>.75;
    const drawEar=(A,s)=>{b.part(A,EARC,{in:SOFT});b.part(A.slice(3).map((k,i)=>[k[0]+s*.3,k[1]+.4,K.ear.R[2]*[.46,.4][i],K.ear.R[2]*[.66,.5][i],k[4]]),[PINK,PINK,PINK2],{g:1,h:1})};
    if(back){drawEar(EL,-1);drawEar(ER,1)}
    // 머리: 위는 둥글고 볼은 폭신
    const hs=K.head,tf=K.tf;
    b.part([...hs.map(h=>{const p=P(h[0],h[1]);return[p[0],p[1],h[2]+Math.max(0,q)*.12,h[3]-Math.max(0,q)*.12,this._a]}),...tf.map(h=>{const p=P(h[0],h[1]);return[p[0],p[1],h[2],h[2]]})],FUR,{in:SOFT,g:3,h:4});
    if(!back){drawEar(EL,-1);drawEar(ER,1)}
    // 얼굴
    const f=(x,y)=>P(x+lx*3.1,y+ly*2.1),E=this.eye,pal={e:EYE,m:EYE2,w:'#ffffff'};
    const spr=(k,R,p)=>b.s(k[0]-R[0].length/2+.01,k[1]-R.length/2+.01,R,p),rev=R=>R.map(t=>[...t].reverse().join(''));
    [-1,1].forEach(s=>{const c=f(s*K.cx,K.cy),q2=this.blush;b.s(c[0]-3,c[1]-1,[' bbbb ','bbbbbb',' bbbb '],{b:q2>.45?BL2:BL});
      const far=s*lx<0?1:0,k=f(s*(K.ex-far*.4),K.ey);
      if(E==='open')spr(k,K.flip&&s>0?[...K.eyeR,...rev(K.eye.slice(4))]:K.eye,pal);
      else if(E==='half'){const h=K.eye.length>>1;spr([k[0],k[1]+h/2],K.eye.slice(-h).map(t=>t.replace(/w/g,'e')),pal)}else spr([k[0],k[1]+1],E==='happy'?K.happy:K.shut,pal)});
    const n=f(0,K.my);b.r(n[0]-1,n[1],2,1,'#f79bb0');const M=K.mouth,mx=n[0]-M[0].length/2+.01;
    if(this.mouth==='open')b.s(n[0]-2.5,n[1]+2,['eeeee','epppe',' eee '],{e:EYE,p:'#ff9db0'});else if(this.mouth==='yawn')b.s(n[0]-2,n[1]+1,[' ee ','eppe','eppe','eppe',' ee '],{e:EYE,p:'#f98299'});else if(this.mouth==='flat')b.r(n[0]-1,n[1]+2,2,1,EYE);else b.s(mx,n[1]+1,M,{e:EYE2});
    // 새싹
    const g=P(-lx*.8,K.top-ly*.4),sa=this.sp.p+this._a;const st=(d,o)=>[g[0]+Math.sin(sa+(o||0))*d,g[1]-Math.cos(sa+(o||0))*d];for(let d=0;d<5;d++){const p=st(d);b.p(p[0],p[1],'#8bbf78').p(p[0]+1,p[1],'#a9d994')}
    const l1=st(6.4,-.72-this.sp.p*.4),l2=st(6.8,.78-this.sp.p*.4);b.part([[l1[0],l1[1],4,2.4,.55+sa]],['#e0f6bd','#bbe59c','#93cc80'],{g:1,h:1}).part([[l2[0]+.6,l2[1],4.2,2.5,-.5+sa]],['#e9facb','#c6ebaa','#9bd288'],{g:1,h:1});const mid=st(4.4);b.p(mid[0],mid[1],'#7fb56e');
    b.outline(LINE);
    // 옷과 모자
    {const w=this.tryw||(typeof S!=='undefined'&&S.wear)||{};if(typeof WEARDRAW!=='undefined'){if(w.neck)sub(b,t=>WEARDRAW[w.neck](t,P,this,X+ln*.6,F+q*.4),'#6d3f58');if(w.hat)sub(b,t=>WEARDRAW[w.hat](t,P,this,X,F),'#7a4258');if(w.face==='glass')[-1,1].forEach(s=>{const c=f(s*K.ex,K.ey);for(let a=0;a<28;a++){const t=a/28*6.283;b.p(c[0]+Math.cos(t)*5.6-.5,c[1]+Math.sin(t)*5.6-.5,'#7a4a34')}const z=f(0,K.ey-1);b.r(z[0]-3,z[1],6,1,'#7a4a34')});if(w.face==='cheek')[-1,1].forEach(s=>{const c=f(s*(K.cx+.4),K.cy);b.r(c[0]-2,c[1],5,1,'#ffc93f').r(c[0]-1,c[1]-1,3,3,'#ffc93f').p(c[0],c[1]-2,'#ffc93f').p(c[0],c[1],'#fff3b8')})}}
    // 들고 있는 소품과 앞발은 맨 앞에
    {const px=X+ln*.5+(this.pL.p>.6&&this.pR.p>.6?0:0),py=Math.min(by+3,(pl[1]+pr[1])/2+3);if(!(th.up&&!down))th.draw(b,px,down?py:by+2,this,pl,pr)}
    const t2=this._pw||(this._pw=new Buf(this.w,this.h));t2.clear();[pl,pr].forEach(p=>{const ox=X+p[2]*7+ln*.55,oy=by-3.4;t2.part([[p[0],p[1],2.7,2.5],[(p[0]*.5+ox*.5),(p[1]*.5+oy*.5),2.3,2.3]],FUR,{g:1,h:1})});t2.outline('#e0b9c4');for(let i=0;i<t2.d.length;i++)if(t2.d[i])b.d[i]=t2.d[i];
    // 먹는 중인 음식: 한 입마다 위쪽부터 동그랗게 사라진다
    if(this.food&&this.act?.n==='eat'){const N=Math.min(4,(this.act.t/.7-.1)|0),fx=Math.round((pl[0]+pr[0])/2)-12,fy=Math.round((pl[1]+pr[1])/2)-15-(this.act.up?3:0),px=this.food.px;for(let y=0;y<24;y++)for(let x=0;x<24;x++){const c=px[y*24+x];if(!c)continue;let gone=0;for(let k=0;k<N;k++)if(Math.hypot(x-[17,8,14,12][k],y-[4,6,11,14][k])<[6.4,6.8,7.6,14][k])gone=1;const X=fx+x,Y=fy+y;if(!gone&&X>=0&&Y>=0&&X<this.w&&Y<this.h)b.d[Y*this.w+X]=c}
      for(let i=0;i<t2.d.length;i++)if(t2.d[i])b.d[i]=t2.d[i]}
    // 머리·몸이 놓인 자리(누르기 판정용)
    this.box={hx:hx,hy:hy-15,bx:X,by};if(ctx){ctx.drawImage(b.canvas(),0,0)}return b}
}
/* 소원마다 들고 있는 것. 앞발(pl, pr)을 따라 움직인다 */
const sub=(b,f,line)=>{const t=sub.b&&sub.b.w===b.w?sub.b:(sub.b=new Buf(b.w,b.h));t.clear();f(t);t.outline(line||'#b98792');for(let i=0;i<t.d.length;i++)if(t.d[i])b.d[i]=t.d[i]};
const rotS=(t,x,y,rows,pal,a)=>{const h=rows.length,w=rows[0].length,c=Math.cos(a),s=Math.sin(a),R=Math.ceil(Math.hypot(w,h)/2)+1;for(let j=-R;j<=R;j++)for(let i=-R;i<=R;i++){const u=Math.floor(i*c+j*s+w/2),v=Math.floor(-i*s+j*c+h/2);if(u>=0&&v>=0&&u<w&&v<h){const k=pal[rows[v][u]];if(k)t.p(x+i,y+j,k)}}};
const CARD_H=['wwwwwwwww','wwwwwwwww','wwwrwrwww','wwrrrrrww','wwrrrrrww','wwwrrrwww','wwwwrwwww','wwwwwwwww','wwwwwwwww'],CARD_S=['wwwwwwwww','wwwwwwwww','wwwwkwwww','wwwkkkwww','wwkkkkkww','wwkkkkkww','wwwwkwwww','wwwwwwwww','wwwwwwwww'];
const THEME={
  cup:{n:'물컵',draw(b,x,y,m,pl,pr){if(m.sip<.2)return;const X=(pl[0]+pr[0])/2,Y=(pl[1]+pr[1])/2-5;sub(b,t=>{t.r(X-3,Y,7,9,'#e4f4ff').r(X-3,Y+3,7,6,'#a9d8f7').r(X-3,Y+3,7,1,'#d3eefd').r(X-2,Y+1,1,6,'#ffffff')},'#8fb4d6')}},
  star:{n:'별',draw(b,x,y,m){sub(b,t=>{rotS(t,x,y+1,['....a....','...aba...','...aba...','aaabbbaaa','.abbbbbc.','..abbbc..','..abbbc..','.abc.cbc.','.cc...cc.'],{a:'#fff3b0',b:'#ffdd6e',c:'#f5bd5c'},m.pr.p*1.2)},'#d49a55')}},
  card:{n:'카드',draw(b,x,y,m,pl,pr){sub(b,t=>rotS(t,pl[0]-7,pl[1]+.6,CARD_H,{w:'#fffdfb',r:'#ff8197'},-.3+m.pr.p*2));sub(b,t=>rotS(t,pr[0]+7,pr[1]+.6,CARD_S,{w:'#fffdfb',k:'#8674b8'},.3+m.pr.p*2))}},
  book:{n:'책',draw(b,x,y,m){const f=(m.t%5)<.35,o=m.pr.p*3;sub(b,t=>{y-=1;t.r(x-10,y-4+o,20,10,'#f7a8b8').r(x-9,y-5+o,9,9,'#fffdf6').r(x,y-5+o,9,9,'#fff6e2').r(x-1,y-4+o,2,9,'#e8c4b2');for(let i=0;i<3;i++)t.r(x-7,y-3+i*2+o,5,1,'#dccdd6').r(x+2,y-3+i*2+o,5,1,'#dccdd6');if(f)t.r(x-1,y-8+o,5,10,'#ffffff')})}},
  bag:{n:'여행 가방',draw(b,x,y,m){const s=m.pr.p*7+m.lean.p*.3;sub(b,t=>{t.r(x-3+s*.4,y-2,6,1,'#c79a7a').r(x-4+s*.4,y-1,1,3,'#c79a7a').r(x+3+s*.4,y-1,1,3,'#c79a7a').r(x-8+s,y+1,16,10,'#ffcf9a').r(x-8+s,y+1,16,2,'#ffe2bd').r(x-8+s,y+9,16,2,'#efb27d').r(x-5+s,y+1,2,10,'#f7a8b8').r(x+3+s,y+1,2,10,'#f7a8b8').s(x-2+s,y+4,['.a.','aaa','.a.'],{a:'#fffaf0'})},'#b98568')}},
  flower:{n:'화분',draw(b,x,y,m,pl,pr){x=pr[0]+7.5;y=pr[1]+1.6;const g=m.grow,o=m.pr.p*3,s=m.sp.p*4;sub(b,t=>{const H=Math.round(3+g*8);for(let i=0;i<H;i++)t.r(x-.5+s*(i/9)**2,y-1-i+o,2,1,'#9bd288');const X=x+s*(H/9)**2,Y=y-1-H+o;if(g>.25)t.part([[x-3.4+s*.2,y-3+o,3,1.8,.5]],['#dff5bd','#bbe59c','#93cc80'],{g:1,h:1});if(g>.5)t.part([[x+3.8+s*.2,y-4.6+o,3,1.8,-.5]],['#dff5bd','#bbe59c','#93cc80'],{g:1,h:1});
      if(g>=1){[[0,-3.6],[3.5,-1],[2.2,3],[-2.2,3],[-3.5,-1]].forEach(([i,j])=>t.part([[X+.5+i,Y+j,2.7,2.7]],['#ffe3ea','#ffb9ca','#ff9db4'],{g:1,h:1}));t.part([[X+.5,Y,2,2]],['#fff3b0','#ffdd6e','#f5bd5c'],{g:1,h:1})}else if(g>.72)t.part([[X+.5,Y-1,2.4,3]],['#ffe3ea','#ffb9ca','#ff9db4'],{g:1,h:1});
      t.r(x-6,y+o,12,2,'#ffb98f').r(x-5,y+2+o,10,6,'#ffcba8').r(x-5,y+6+o,10,2,'#f0a883').r(x-4,y+2+o,2,4,'#ffe2cc')},'#b98568')}}
};
