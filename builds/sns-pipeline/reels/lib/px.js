// 픽셀 릴스 공통 그림 도구와 장면(270×480). blind-pixel.html과 blind-trio.html이 같이 쓴다.
export const W=270,H=480,cv=document.getElementById('c'),g=cv.getContext('2d')
export const INK='#141414',PAPER='#f3eee4',GRAY='#cbbfae',RED='#d62f28',DRED='#a81f1a',SKIN='#f2b08c',SKIN2='#d98a68',SUIT='#2f3650',WHITE='#ffffff'
export const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),mix=(a,b,k)=>a+(b-a)*k,R=Math.round
export const out=x=>1-(1-cl(x))**3,back=x=>{x=cl(x);return 1+2.7*(x-1)**3+1.7*(x-1)**2}
/** 칸 단위 사각형 */
export const rect=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(R(x),R(y),R(w),R(h))}
/** 계단 모양 타원 */
export const ell=(cx,cy,rx,ry,c)=>{g.fillStyle=c;for(let y=Math.ceil(-ry);y<=ry;y++){const w=rx*Math.sqrt(Math.max(0,1-(y/ry)**2));g.fillRect(R(cx-w),R(cy+y),Math.max(1,R(2*w)),1)}}
/** 계단 모양 다각형 */
export const poly=(p,c)=>{g.fillStyle=c;const ys=p.map(a=>a[1]);for(let y=Math.floor(Math.min(...ys));y<=Math.max(...ys);y++){const xs=[];p.forEach((a,i)=>{const b=p[(i+1)%p.length];if(a[1]<=y+.5!==b[1]<=y+.5)xs.push(a[0]+(y+.5-a[1])/(b[1]-a[1])*(b[0]-a[0]))});xs.sort((a,b)=>a-b);for(let i=0;i+1<xs.length;i+=2)g.fillRect(R(xs[i]),y,Math.max(1,R(xs[i+1])-R(xs[i])),1)}}
/** 굵은 선 */
export const line=(x1,y1,x2,y2,c,w=1)=>{const n=Math.max(1,Math.hypot(x2-x1,y2-y1));for(let i=0;i<=n;i++)rect(mix(x1,x2,i/n)-w/2,mix(y1,y2,i/n)-w/2,w,w,c)}
/** 타원 가장자리 그늘(체크무늬) */
export const shade=(cx,cy,rx,ry,dx,dy,c)=>{g.fillStyle=c;for(let y=-ry;y<=ry;y++)for(let x=-rx;x<=rx;x++){const X=R(cx+x),Y=R(cy+y);if((X+Y)%2==0&&(x/rx)**2+(y/ry)**2<.96&&((x+dx)/rx)**2+((y+dy)/ry)**2>1)g.fillRect(X,Y,1,1)}}
export const tc=document.createElement('canvas');tc.width=W;tc.height=40;const tg=tc.getContext('2d',{willReadFrequently:true}),cache={}
/** 글 한 줄을 번짐 없는 칸 그림으로 만든다 */
export function glyph(s,size,font,col){const k=[s,size,font,col].join();if(cache[k])return cache[k]
  tg.clearRect(0,0,W,40);tg.font=`${size}px ${font}`;tg.fillStyle=col;tg.textBaseline='top';tg.fillText(s,2,4);const w=Math.ceil(tg.measureText(s).width)+4
  const d=tg.getImageData(0,0,W,40);for(let i=3;i<d.data.length;i+=4)d.data[i]=d.data[i]>110?255:0
  const o=document.createElement('canvas');o.width=W;o.height=40;o.getContext('2d').putImageData(d,0,0);return cache[k]={o,w}}
/** 글 쓰기. align: 0 왼쪽, .5 가운데. 테두리는 검정 */
export function text(s,x,y,size=24,col=WHITE,align=.5,font=size>=24?'GB':'G',ow=size>=24?2:1){const a=glyph(s,size,font,col),b=glyph(s,size,font,INK),X=R(x-a.w*align)
  if(ow)for(let i=-ow;i<=ow;i++)for(let j=-ow;j<=ow;j++)g.drawImage(b.o,X+i,y+j);g.drawImage(a.o,X,y)}
/** 우리 점: 이 채널의 주인공. sq는 찌그러짐, eyes면 눈이 달림 */
export function dot(x,y,r=8,sq=1,eyes=0){ell(x,y,r/sq+1,r*sq+1,INK);ell(x,y,r/sq,r*sq,RED);rect(x-r*.5,y-r*.5*sq,2,2,'#ff8b80');if(eyes){rect(x-3,y-1,2,3,WHITE);rect(x+2,y-1,2,3,WHITE);rect(x-3,y+1,2,1,INK);rect(x+2,y+1,2,1,INK)}}
/** 부장님. (x,y)=머리 가운데, s=크기, m=입 벌림 0~1 */
export function boss(x,y,s,m,tilt=0,point=0){
  const e=(a,b,rx,ry,c)=>ell(x+(a+b*-tilt)*s,y+(b+a*tilt)*s,rx*s,ry*s,c),p=(q,c)=>poly(q.map(([a,b])=>[x+(a+b*-tilt)*s,y+(b+a*tilt)*s]),c),b=(q,c)=>poly(q.map(([a,c])=>[x+a*s,y+c*s]),c),o=1.6/s
  b([[-34,50],[34,50],[84,78],[96,800],[-96,800],[-84,78]],INK);b([[-32,52],[32,52],[81,80],[92,800],[-92,800],[-81,80]],SUIT)
  b([[-24,50],[24,50],[0,140]],WHITE);b([[-9,60],[9,60],[6,72],[13,130],[0,146],[-13,130],[-6,72]],RED);b([[-26,50],[-36,58],[-4,136]],'#444d6e');b([[26,50],[36,58],[4,136]],'#444d6e')
  for(const k of[-1,1]){e(k*53,4,10+o,14+o,INK);e(k*53,4,10,14,SKIN2)}
  e(0,0,52+o,58+o,INK);e(0,0,52,58,SKIN);if(s>.8)shade(x,y,R(52*s),R(58*s),10,8,SKIN2)
  for(let i=-3;i<4;i++)p([[i*11-16,-52+Math.abs(i)*3],[i*11+15,-62+Math.abs(i)*4],[i*11+16,-58+Math.abs(i)*4],[i*11-14,-47+Math.abs(i)*3]],INK)
  for(const k of[-1,1]){e(k*20,-8,13+o,12+o,INK);e(k*20,-8,13,12,WHITE);e(k*17,-6,4.5,5,INK);p([[k*4,-16],[k*38,-34],[k*39,-25],[k*5,-7]],INK)}
  e(0,10,9+o,8+o,INK);e(0,10,9,8,'#e8705a')
  const h=4+m*17;e(0,33,24+o,h+o,INK);if(m>.2){e(0,33,24,h,'#5a0f12');e(0,33+h*.55,14,h*.4,RED);p([[-17,33-h*.72],[17,33-h*.72],[15,33-h*.3],[-15,33-h*.3]],WHITE)}
  if(point){const px=x-52*s,py=y+(118+point*8)*s;ell(px,py,34*s+2,30*s+2,INK);ell(px,py,34*s,30*s,SKIN);shade(px,py,R(34*s),R(30*s),7,7,SKIN2);ell(px-4*s,py-6*s,17*s+2,17*s+2,INK);ell(px-4*s,py-6*s,17*s,17*s,'#f8c4a4');for(let i=0;i<3;i++)rect(px+(2+i*10)*s,py+(14-i*4)*s,2,12*s,INK)}
}
/** 줄무늬 벽지 */
export const wall=()=>{for(let y=0;y<H;y+=12){rect(0,y,W,6,PAPER);rect(0,y+6,W,6,GRAY)}}
/** 부채꼴 햇살 배경 */
export function burst(t){rect(0,0,W,H,RED);for(let i=0;i<12;i++){const a=i*Math.PI/6+t*.35;poly([[135,250],[135+500*Math.cos(a),250+500*Math.sin(a)],[135+500*Math.cos(a+.26),250+500*Math.sin(a+.26)]],DRED)}}
/** 깊이 눈금: 채널 공통 장치 */
export function depth(mm,max=24){rect(12,120,3,250,'#4a4543');for(let i=0;i<=6;i++)rect(12,120+i*41.5,i%3?6:9,1,'#8a8278');const y=120+250*mm/max;rect(12,120,3,y-120,RED);rect(9,y-1,9,3,WHITE);text(mm.toFixed(0)+'mm',21,R(y)-7,12,WHITE,0)}
/** 이름표와 이끄는 선 */
export const tag=(s,x,y,tx,ty,al=0)=>{line(x+(al?-2:2),y+13,tx,ty,WHITE);text(s,x,y,12,WHITE,al)}

export const HX=225,HY=162,DX=37,DY=154   // 시험 배치: 간격 752px(실제), 인스타 오른쪽 단추(약 830px 아래)보다 위
/** 망막 세포 하나. 위(빛)를 쳐다본다 */
export function cell(x,y,i,t,lookx){const c=i%3?'#e88a5e':'#5aa6b8',b=Math.sin(t*5+i*1.7)*2;rect(x-9,y+b-1,18,150,INK);ell(x,y+b,9,10,INK);ell(x,y+b,8,9,c);rect(x-8,y+b,16,150,c);rect(x+4,y+b+2,2,120,INK+'33')
  const d=cl((lookx-x)/30,-1,1)*2;for(const k of[-1,1]){rect(x+k*4-2,y+b-1,4,6,WHITE);rect(x+k*4-1+d*.5,y+b+(t>1.1?-1:1),2,3,INK)}}
/** 4. 세포가 없는 구멍 */
export function s4(t,l1='딱 여기만',l2='빛 볼 세포가 없습니다'){rect(0,0,W,H,'#1d3f52');for(let i=0;i<40;i++)rect((i*67)%W,(i*41+t*14)%230+100,2,2,'#2c5a70')
  rect(0,350,W,130,'#7d1f24');rect(0,392,W,88,'#5a1418');const hx=128
  for(let i=0;i<13;i++){const x=12+i*21;if(Math.abs(x-hx)>34)cell(x,262,i,t,hx)}
  poly([[hx-27,300],[hx+27,300],[hx+21,480],[hx-21,480]],INK);for(let i=0;i<6;i++)rect(hx-21+i*7,304,5,180,i%2?'#e0b84c':'#c4983a')
  const y=t<.6?mix(90,290,(t/.6)**2):290-Math.abs(Math.sin((t-.6)*5))*22*Math.exp(-(t-.6)*2);dot(hx,y,10,t>.58&&t<.72?.7:1,1)
  if(t>1)text('비었음',hx,222,12,WHITE);if(t>1.5)tag('시신경이 나가는 길',150,424,hx+16,404)
  text(l1,135,38);text(l2,135,68)}
/** 작업모 쓴 뇌 */
export function brain(bx,by){
  for(const [a,b,c,d]of[[-16,-8,22,20],[14,-10,22,20],[-20,8,20,16],[18,8,22,16],[0,0,24,24]])ell(bx+a,by+b,c+2,d+2,INK);for(const [a,b,c,d]of[[-16,-8,22,20],[14,-10,22,20],[-20,8,20,16],[18,8,22,16],[0,0,24,24]])ell(bx+a,by+b,c,d,'#f0a0a8')
  for(const [a,b,c,d]of[[-22,-18,-10,-10],[-10,-10,-14,-2],[6,-26,2,-16],[2,-16,12,-10],[24,-14,16,-8],[-32,4,-22,8],[26,6,32,2]])line(bx+a,by+b,bx+c,by+d,'#b85a68',2)
  for(const s of[-1,1]){ell(bx+s*8,by+2,5,6,WHITE);rect(bx+s*8,by+1,3,4,INK);rect(bx+s*12-3,by+24,6,16,INK)}rect(bx-5,by+12,11,2,INK);poly([[bx-26,by-24],[bx+26,by-26],[bx+16,by-44],[bx-16,by-42]],INK);poly([[bx-23,by-26],[bx+23,by-28],[bx+14,by-42],[bx-14,by-40]],PAPER)}
/** 5. 뇌가 벽지를 칠한다 */
export function s5(t,l1='그래서 뇌가 몰래',l2='벽지를 칠해둡니다'){wall();const k=cl((t-.8)/1.7),w=70,h=76,x0=HX-w/2-60,y0=HY+8,n=R(h*k)
  boss(x0+w/2,y0+h/2,.5,0)   // 몸은 남고 머리 자리만 구멍
  ell(x0+w/2,y0+h/2,w/2+2,h/2+2,INK);g.save();g.beginPath();g.rect(0,0,W,y0+n);g.clip();ell(x0+w/2,y0+h/2,w/2+2,h/2+2,PAPER);for(let y=0;y<H;y+=12)for(let r=6;r<12;r++){const yy=y+r-(y0+h/2),q=(h/2+2)**2-yy*yy;if(q>0){const v=(w/2+2)*Math.sqrt(q)/(h/2+2);rect(x0+w/2-v,y+r,2*v,1,GRAY)}}g.restore()
  const bx=mix(-50,78,back(t/.6)),by=300+Math.sin(t*9)*2,ry=y0+n,rx=x0+w/2+(k>0&&k<1?Math.sin(t*20)*22:0)
  line(bx+30,by-6,rx,ry+6,INK,5);line(bx+30,by-6,rx,ry+6,'#8a8278',3);rect(rx-20,ry-6,40,13,INK);rect(rx-18,ry-4,36,9,k%1?GRAY:PAPER)
  brain(bx,by)
  text(l1,135,38);text(l2,135,68);if(k>=1)text('감쪽같죠',x0+w/2,y0-34,24)}
/** 7. 점이 이름의 마침표가 된다 */
export function s7(t){rect(0,0,W,H,INK);const x=35,y=196;wm(x,y);const k=t<.45?mix(-20,y+44,(t/.45)**2):y+44-Math.abs(Math.sin((t-.45)*7))*30*Math.exp(-(t-.45)*3.4);dot(x+194,k,8,1,t<1?1:0)
  if(t>.8)text('그거 왜 그런지 궁금하지 않아?',135,272,12,'#cbbfae',.5,'G',0)}
/** 이름 글자(칸 두껍게) */
export function wm(x,y){const f={c:['.###','#...','#...','#...','.###'],u:['#..#','#..#','#..#','#..#','.###'],r:['#.##','##..','#...','#...','#...'],i:['#','.','#','#','#'],o:['.##.','#..#','#..#','#..#','.##.']};let X=x;for(const ch of'curio'){f[ch].forEach((r,j)=>[...r].forEach((v,i)=>v=='#'&&rect(X+i*9,y+j*10+(ch=='i'&&j==0?-4:0),9,10,WHITE)));X+=f[ch][0].length*9+(ch=='i'?8:7)}}

