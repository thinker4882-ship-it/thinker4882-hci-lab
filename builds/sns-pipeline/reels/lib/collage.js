// 종이 콜라주 공통 엔진: 조각 오리기·놓기, 방, 카메라, 자막 쪽지, 장면 전환 번짐. blind-room.html에서 떼어 냄(그 편은 자기 안의 옛 사본을 씀)
// 쓰는 법: import * as C from './lib/collage.js' → C.film({boxes, scenes, words, speed, mute}). 그리는 붓은 C.g
const W=1080,H=1920,main=document.getElementById('c').getContext('2d');let g=main
const TEAL='#1f6f75',OCHRE='#c2933a',RED='#c0392f',CREAM='#f3e8cf',INK='#221c17',NAVY='#1b2638',SUN='#e2ad3e'
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),mix=(a,b,k)=>a+(b-a)*k,out=k=>1-(1-cl(k))**3,io=k=>{k=cl(k);return k<.5?4*k**3:1-(-2*k+2)**3/2},back=k=>{k=cl(k);return 1+2.4*(k-1)**3+1.4*(k-1)**2},on=(t,a,d=.25)=>cl((t-a)/d)
const rnd=n=>{const x=Math.sin(n*127.1+3.7)*43758.5453;return x-Math.floor(x)},tw=t=>Math.floor(t*12+.01)/12
const mk=(w,h,f)=>{const k=document.createElement('canvas');k.width=w;k.height=h;f(k.getContext('2d'));return k}
const load=n=>new Promise(r=>{const i=new Image;i.onload=()=>r(i);i.src=`assets/${n.includes('/')?n:'blind-collage/'+n}.png`})
// ───── 조각 ─────
const BOX={man:{sit:[48,56,624,900],sip:[728,56,660,900],shrug:[1400,56,628,900],wow:[12,1132,660,792],smirk:[696,1132,660,792],fog:[1380,1132,656,792]},
people:{blue0:[80,112,392,548],yellow0:[576,128,404,536],purple0:[1080,112,396,552],red0:[1580,108,396,556],blue1:[172,764,244,572],yellow1:[620,772,300,564],purple1:[1164,764,264,572],red1:[1612,764,292,572],cart:[56,1464,952,476],up:[1112,1504,364,368],down:[1568,1600,392,280]},
room:{window:[116,40,512,632],door:[780,48,484,636],paint:[1396,112,544,488],clock:[260,704,244,760],lamp:[868,704,304,764],book:[1420,744,488,708],fern:[1396,1512,544,488],pot:[828,1604,424,320]},
brain:{head:[708,20,620,604],brain:[16,40,632,564],eyecut:[1416,76,620,488],phone:[1408,704,532,628],eye:[16,768,640,460],lid:[704,776,644,428],hat:[808,1296,356,736],paste:[64,1324,500,696],hand:[1260,1476,772,404]}}
// 그림 파일의 배치 순서가 이름과 다른 것은 여기서 바로잡는다(머리와 뇌)
;[BOX.brain.head,BOX.brain.brain]=[BOX.brain.head,BOX.brain.brain]
const S={},SH={}
/** 조각과 그림자를 미리 구워 둔다 */
function bake(img,name,[x,y,w,h]){S[name]=mk(w,h,q=>q.drawImage(img,x,y,w,h,0,0,w,h));SH[name]=mk(w+120,h+120,q=>{q.filter='blur(14px)';q.drawImage(S[name],60,60);q.filter='none';q.globalCompositeOperation='source-in';q.fillStyle='#120c06';q.fillRect(0,0,w+120,h+120)})}
/** 조각을 놓는다. 기준은 바닥 가운데(mid면 한가운데). lift가 클수록 떠 보인다 */
function put(n,x,y,w,{rot=0,flip=1,lift=1,mid=0,a=1,sy=1}={}){const s=S[n],k=w/s.width,oy=mid?-s.height/2:-s.height;g.save();g.globalAlpha*=a;for(const sh of[1,0]){g.save();g.translate(x+(sh?6+lift*8:0),y+(sh?6+lift*9:0));g.rotate(rot);g.scale(k*flip,k*sy);if(sh){g.globalAlpha*=.42;g.drawImage(SH[n],-s.width/2-60,oy-60)}else g.drawImage(s,-s.width/2,oy);g.restore()}g.restore()}
/** 걷는 사람: 다리 그림 두 장을 번갈아 끼운다 */
const walk=(n,x,y,h,t,ph=0,o={})=>{const f=Math.floor(t*7+ph)%2,s=S[n+f];put(n+f,x,y-f*h*.03,h*s.width/s.height*(s.height/560),{rot:(f?1:-1)*.018,lift:.4,...o})}
const bird=(x,y,w,t,o={})=>{const f=Math.floor(t*11)%2;put(f?'up':'down',x,y+(f?-1:1)*w*.05,f?w*.93:w,{mid:1,lift:3,...o})}
// ───── 종이 ─────
const PAT=mk(180,240,q=>{q.fillStyle=TEAL;q.fillRect(0,0,180,240);const leaf=(x,y)=>{q.save();q.translate(x,y);q.strokeStyle=q.fillStyle='#2f8186';q.lineWidth=3;for(const s of[-1,1]){q.beginPath();q.moveTo(0,46);q.bezierCurveTo(s*52,30,s*48,-22,0,-12);q.stroke();q.beginPath();q.moveTo(0,46);q.bezierCurveTo(s*24,20,s*20,-4,0,-52);q.fill()}q.beginPath();q.arc(0,-66,6,0,7);q.fill();q.restore()};leaf(45,70);leaf(135,190);q.fillStyle='rgba(0,0,0,.07)';q.fillRect(88,0,4,240)})
const TILE=mk(256,256,q=>{const d=q.createImageData(256,256);for(let i=0;i<65536;i++){const v=rnd(i)*255;d.data.set([v,v,v,24],i*4)}q.putImageData(d,0,0)})
const VIG=mk(W,H,q=>{const r=q.createRadialGradient(540,900,520,540,960,1250);r.addColorStop(0,'rgba(20,10,0,0)');r.addColorStop(1,'rgba(20,10,0,.55)');q.fillStyle=r;q.fillRect(0,0,W,H)})
const wall=(x,y,w,h)=>{g.save();g.translate(x,y);g.fillStyle=g.createPattern(PAT,'repeat');g.fillRect(0,0,w,h);g.restore()}
/** 찢은 색종이 바닥 */
function torn(x0,x1,y,h,col,seed=1){for(const [dy,cc] of[[-10,'#f4ecd9'],[0,col]]){g.beginPath();g.moveTo(x0,y+h);for(let x=x0;x<=x1;x+=14)g.lineTo(x,y+dy+(rnd(x+seed*99+(dy?7:0))-.5)*14);g.lineTo(x1,y+h);g.fillStyle=cc;g.fill()}}
/** 찢은 모양의 덩어리 (원이나 구멍) */
function blob(x,y,r,col,{rim=0,seed=1,sq=1}={}){for(const e of rim?[rim,0]:[0]){g.beginPath();for(let i=0;i<=64;i++){const a=i/64*6.2832,q=r+e+(rnd(i%64+seed+(e?80:0))-.5)*(rim?16:9);g.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q*sq)}g.fillStyle=e?CREAM:col;g.fill()}}
const rays=(x,y,t,a,b)=>{g.fillStyle=a;g.fillRect(-300,-300,W+600,H+600);g.fillStyle=b;for(let i=0;i<16;i++){const k=i/16*6.2832+t*.18;g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.cos(k-.1)*1900,y+Math.sin(k-.1)*1900);g.lineTo(x+Math.cos(k+.1)*1900,y+Math.sin(k+.1)*1900);g.fill()}}
/** 조각을 부스러기로 흩는다 */
function shred(n,x,y,w,t){const s=S[n],k=w/s.width,q=s.width/8;for(let i=0;i<8;i++)for(let j=0;j*q<s.height;j++){const r=rnd(i*13+j*7),r2=rnd(i*5+j*31),h=Math.min(q,s.height-j*q),px=x+(i-3.5)*q*k+((i-3.5)*90+(r-.75)*620)*t,py=y-s.height*k+(j+.5)*q*k+(-380-r2*800)*t+1700*t*t;g.save();g.translate(px,py);g.rotate((r-.5)*15*t);g.scale(Math.cos(t*10*r2+r),1);g.fillStyle='rgba(18,12,6,.25)';g.fillRect(-q*k/2+7,-q*k/2+9,q*k,q*k);g.drawImage(s,i*q,j*q,q,h,-q*k/2,-q*k/2,q*k,h*k);g.restore()}}
// ───── 카메라 ─────
/** 열쇠 장면 [초,x,y,확대] 사이를 부드럽게 잇는다 */
function camAt(K,t){let i=K.findLastIndex(k=>k[0]<=t);if(i<0)i=0;const a=K[i],b=K[i+1]||a,k=a==b?0:io((t-a[0])/(b[0]-a[0]));return[mix(a[1],b[1],k),mix(a[2],b[2],k),mix(a[3],b[3],k)]}
/** 깊이 d의 층에서 그린다. d가 작으면 멀어서 천천히 움직인다 */
const layer=([cx,cy,z],d,ox,oy,f)=>{g.save();g.translate(540+(ox-cx)*z*d,960+(oy-cy)*z*d);g.scale(z*(1+(d-1)*.4),z*(1+(d-1)*.4));f();g.restore()}
// ───── 방 ─────
const NAMES=['blue','yellow','purple','red']
/** 방을 그린다. opt.dark 0~1 어둡게(사람들은 그대로), opt.pose 할아버지 자세, opt.fx 추가로 그릴 것 */
function room(cam,t,{dark=0,pose='sit',people,hole,front,rock=0,clear=0}={}){const s=tw(t)
  g.fillStyle=TEAL;g.fillRect(-400,-400,W+800,H+800)
  layer(cam,.86,1800,900,()=>{wall(-2600,-1500,5200,1900)
    put('paint',250,-440,440,{mid:1,rot:.012});put('window',1010+clear*420,250,820)
    g.save();g.globalCompositeOperation='screen';g.globalAlpha=.2*(1-dark);const l=g.createLinearGradient(900,-300,300,700);l.addColorStop(0,'#ffe9b0');l.addColorStop(1,'rgba(255,233,176,0)');g.fillStyle=l;g.beginPath();g.moveTo(800,-480);g.lineTo(1200,-480);g.lineTo(700,900);g.lineTo(-100,900);g.fill();g.restore()})
  layer(cam,.92,1800,900,()=>{put('book',-740,400,560);put('clock',-300,410,250);if(!clear)put('lamp',560,440,330)})
  layer(cam,1,1800,900,()=>{g.fillStyle='#11151f';g.fillRect(-1545,-480,310,870);put('door',-1290,425,800);torn(-2700,2700,395,1500,OCHRE,1);g.save();g.scale(1,.24);blob(130,2020,620,'#8e3029',{rim:26,seed:5});blob(130,2020,470,'#a8443a',{seed:9});g.restore()
    put(pose,130,560,640,{rot:rock||Math.sin(s*2.4)*.004,lift:.8})})
  if(dark){g.fillStyle=`rgba(8,10,18,${dark})`;g.fillRect(0,0,W,H)}
  if(hole)layer(cam,1,1800,900,()=>hole(s))
  if(people)layer(cam,1,1800,900,()=>people(s,t))
  layer(cam,1.35,1800,900,()=>{if(!dark){g.filter='blur(5px)';put('fern',-760,980,620);put('fern',1250,1000,700,{flip:-1});g.filter='none'}})
  if(front)front(s,t)}
const doorClip=f=>{g.save();g.beginPath();g.rect(-1532,-900,6000,2400);g.clip();f();g.restore()}
/** 문에서 나와 걸어오는 행렬 */
const parade=(t0,v=560)=>s=>{doorClip(()=>NAMES.forEach((n,i)=>{const x=-1560+(s-t0)*v-i*250+(i%2)*30;if(x>-1800)walk(n,x,mix(440,545+(i%2)*45,cl((x+1560)/330)),430,s,i)}))}
function captions(t,WORDS,mute){const G=WORDS.findLast(q=>q[0][0].t<=t+.001);if(!G||mute.some(([a,b])=>t>=a&&t<b))return;const all=G.flat(),cur=all.findLast(w=>w.t<=t+.001);g.font='900 74px "Noto Serif KR"';g.textBaseline='middle';g.textAlign='center'
  G.forEach((L,li)=>{const ws=L.map(w=>g.measureText(w.x).width+38),tot=ws.reduce((a,b)=>a+b,0)+(L.length-1)*8;let x=540-tot/2;L.forEach((w,i)=>{const cx=x+ws[i]/2,q=ws[i];x+=q+8;if(w.t>t+.001)return;const a=t-w.t,k=a<.04?1.22:a<.08?1.08:1,now=w==cur;g.save();g.translate(cx,330+li*122);g.scale(k,k);g.rotate((rnd(w.t*31+i)-.5)*.045);const hot=w.key;g.fillStyle='rgba(10,6,2,.38)';g.fillRect(-q/2+7,-50+10,q,104);g.beginPath();for(let e=-q/2;e<=q/2;e+=12)g.lineTo(e,-52+rnd(e+w.t)*6);for(let e=q/2;e>=-q/2;e-=12)g.lineTo(e,50+rnd(e+w.t+5)*6);g.fillStyle=hot?RED:now?'#fffaf0':'#e6d9bc';g.fill();g.fillStyle=hot?'#fff8ea':now?INK:'#6d6251';g.fillText(w.x,0,-3);g.restore()})});g.textAlign='left'}
// ───── 간판과 화살표 (맹점 편에서 옮겨 옴. 그 편은 자기 안의 사본을 씀) ─────
/** 종이 간판 글씨 */
function sign(x,y,txt,px,{bg=CREAM,fg=INK,rot=0,k=1,dot=0}={}){g.save();g.translate(x,y);g.rotate(rot);g.scale(k,k);g.font=`900 ${px}px "Noto Serif KR"`;g.textAlign='left';g.textBaseline='middle';const w=g.measureText(txt).width+px*.7,h=px*1.42,l=-w/2;g.fillStyle='rgba(10,6,2,.38)';g.fillRect(l+8,-h/2+10,w,h);g.beginPath();for(let i=0;i<=20;i++)g.lineTo(l+w*i/20,-h/2+rnd(i+px)*7);for(let i=20;i>=0;i--)g.lineTo(l+w*i/20,h/2-rnd(i+px+40)*7);g.fillStyle=bg;g.fill();g.fillStyle=fg;g.fillText(txt,l+px*.35,-px*.04);if(dot){g.fillStyle=RED;g.fillText('.',l+px*.35+g.measureText(txt.split('.')[0]).width,-px*.04)}g.restore()}
/** 빛 화살표 */
function arrow(x,y,k=1){g.save();g.translate(x,y);g.scale(k,k);for(const [dx,dy,c] of[[6,9,'rgba(0,0,0,.25)'],[0,0,'#ffe27a']]){g.fillStyle=c;g.beginPath();[[-95,-14],[45,-14],[45,-36],[95,0],[45,36],[45,14],[-95,14]].forEach(([a,b])=>g.lineTo(a+dx,b+dy));g.closePath();g.fill();if(!dx){g.strokeStyle=INK;g.lineWidth=5;g.stroke()}}g.restore()}
// ───── 한 장 그리기 ─────
const TMP=mk(W,H,()=>{}),tg=TMP.getContext('2d')
/** 휙 지나갈 때 번짐: 같은 그림을 움직인 방향으로 겹친다 */
function smear(dx,dy){const n=26;main.save();for(let i=1;i<n;i++){main.globalAlpha=1/(i+1);main.drawImage(TMP,dx*(i/n-.5),dy*(i/n-.5))}main.restore()}
/** 대본 글("단어 초|단어 초/둘째 줄;다음 자막", *는 강조)을 자막 묶음으로 바꾼다 */
const script=(x,SP)=>x.split(';').map(G=>G.split('/').map(L=>L.split('|').map(w=>{const [a,b]=w.split(' ');return{x:a.replace('*',''),key:a[0]=='*',t:+b/SP}})))
/** 영화 하나를 준비한다. scenes: [시작 초, 그리기(t), {soft:번짐 없이 넘어감, cam:카메라 열쇠}] */
export async function film({boxes={},scenes:SC,words,speed,mute=[]}){
  const all={...BOX,...boxes};await Promise.all(Object.keys(all).map(async n=>{const im=await load(n);for(const k in all[n])bake(im,k,all[n][k])}))
  await document.fonts.load('900 74px "Noto Serif KR"');const WORDS=script(words,speed)
  window.seek=t=>{const i=SC.findLastIndex(x=>x[0]<=t+.001),[t0,draw,o={}]=SC[i],nx=SC[i+1],next=nx?.[0]??99;let oy=0,vx=0,vy=0
    if(next-t<.1&&!nx[2]?.soft){const k=1-(next-t)/.1;oy=-k*k*620;vy=520*k}if(i&&!o.soft&&t-t0<.16){const k=1-(t-t0)/.16;oy=k**3*760;vy=560*k}
    if(o.cam){const a=camAt(o.cam,t-1/60),b=camAt(o.cam,t+1/60);vx=(b[0]-a[0])*a[2];vy=vy||(b[1]-a[1])*a[2]}
    g=tg;g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.fillStyle='#111';g.fillRect(0,0,W,H);g.save();draw(t);g.restore();g=main;g.setTransform(1,0,0,1,0,0);g.globalAlpha=1
    if(oy){g.fillStyle=OCHRE;g.fillRect(0,0,W,H)}g.drawImage(TMP,0,oy);if(oy)g.drawImage(TMP,0,oy+(oy<0?H:-H));if(Math.hypot(vx,vy)>70){if(oy)tg.drawImage(main.canvas,0,0);smear(vx*1.1,vy*1.1)}
    g.drawImage(VIG,0,0);g.save();g.globalCompositeOperation='overlay';g.fillStyle=g.createPattern(TILE,'repeat');g.fillRect(0,0,W,H);g.restore();captions(t,WORDS,mute)}
  seek(0);window.ready=true}
export {g,W,H,TEAL,OCHRE,RED,CREAM,INK,NAVY,SUN,cl,mix,out,io,back,on,rnd,tw,S,SH,put,walk,bird,wall,torn,blob,rays,shred,camAt,layer,room,NAMES,PAT,sign,arrow}
