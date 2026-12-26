// HTML의 window.seek(초)를 한 장씩 찍어 mp4로 묶는다. 설치 없이 Edge + ffmpeg만 쓴다.
// 사용: node render.mjs blind-3d.html 20 [fps] [찍을 초들 "1,3,8" = 낱장만]
import {spawn} from 'node:child_process';import http from 'node:http';import fs from 'node:fs';import path from 'node:path';import os from 'node:os'
const [file,dur,fps=30,stills]=process.argv.slice(2),dir=import.meta.dirname,name=path.basename(file).replace('.html','').replace('?v=','-')   // 'x.html?v=a' → x-a
const MIME={'.html':'text/html','.js':'text/javascript','.png':'image/png'}
const srv=http.createServer((q,s)=>{const f=path.join(dir,decodeURIComponent(new URL(q.url,'http://x').pathname));if(!f.startsWith(dir+path.sep)||!fs.existsSync(f)||fs.statSync(f).isDirectory()){s.writeHead(404);return s.end()}s.writeHead(200,{'content-type':MIME[path.extname(f)]||'application/octet-stream'});fs.createReadStream(f).pipe(s)})
await new Promise(r=>srv.listen(0,'127.0.0.1',r))
const prof=fs.mkdtempSync(path.join(os.tmpdir(),'reel-'))
const edge=spawn('C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',['--headless=new','--remote-debugging-port=0','--user-data-dir='+prof,'--hide-scrollbars','--force-device-scale-factor=1','--window-size=1080,1920','--enable-unsafe-swiftshader','about:blank'])
const base=await new Promise((r,j)=>{let b='';edge.stderr.on('data',d=>{b+=d;const m=b.match(/ws:\/\/([^/]+)\//);if(m)r(m[1])});setTimeout(()=>j(Error('Edge 시작 실패')),20000).unref()})
const tab=(await (await fetch(`http://${base}/json`)).json()).find(t=>t.type==='page'),ws=new WebSocket(tab.webSocketDebuggerUrl)
await new Promise(r=>ws.onopen=r);let id=0;const wait=new Map()
ws.onmessage=e=>{const m=JSON.parse(e.data);wait.get(m.id)?.(m);wait.delete(m.id)}
const cmd=(method,params={})=>new Promise((r,j)=>{wait.set(++id,m=>m.error?j(Error(m.error.message)):r(m.result));ws.send(JSON.stringify({id,method,params}))})
const ev=async x=>{const o=await cmd('Runtime.evaluate',{expression:x,returnByValue:true});if(o.exceptionDetails)throw Error(o.exceptionDetails.exception?.description);return o.result.value}
/** 8비트풍 효과음을 섞어 WAV로 만든다. [주파수 시작, 끝, 길이, 크기, 잡음 비율] */
function sound(list,dur){
  const SR=44100,a=new Float32Array(SR*dur),K={yell:[[190,120,.5,.3,.25]],pop:[[300,900,.12,.25,0]],tick:[[880,880,.05,.15,0]],huh:[[420,640,.22,.22,0]],jump:[[300,1000,.3,.22,0]],fall:[[1000,120,.45,.22,0]],dig:Array.from({length:14},(_,i)=>[150-i*4,90,.09,.22,.6,i*.2]),land:[[160,60,.2,.4,.3]],paint:[[500,300,.35,.12,.9]],ding:[[1047,1047,.3,.2,0],[1568,1568,.4,.15,0,.08]],logo:[[523,523,.12,.2,0],[659,659,.12,.2,0,.12],[1047,1047,.5,.2,0,.24]]}
  for(const [t,k]of list)for(const [f0,f1,len,vol,nz,d=0]of K[k]){let ph=0,n=0;for(let i=0;i<len*SR;i++){const q=i/(len*SR),j=((t+d)*SR|0)+i;if(j>=a.length)break;ph+=(f0+(f1-f0)*q)/SR;if(i%8==0)n=Math.random()*2-1;a[j]+=vol*(1-q)*Math.min(1,i/90)*((ph%1<.5?1:-1)*(1-nz)+n*nz)}}
  const b=Buffer.alloc(44+a.length*2);b.write('RIFF');b.writeUInt32LE(36+a.length*2,4);b.write('WAVEfmt ',8);b.writeUInt32LE(16,16);b.writeUInt16LE(1,20);b.writeUInt16LE(1,22);b.writeUInt32LE(SR,24);b.writeUInt32LE(SR*2,28);b.writeUInt16LE(2,32);b.writeUInt16LE(16,34);b.write('data',36);b.writeUInt32LE(a.length*2,40)
  a.forEach((v,i)=>b.writeInt16LE(Math.max(-1,Math.min(1,v))*32000|0,44+i*2));return b}
let code=0
try{
  await cmd('Emulation.setDeviceMetricsOverride',{width:1080,height:1920,deviceScaleFactor:1,mobile:false})
  await cmd('Page.navigate',{url:`http://127.0.0.1:${srv.address().port}/${file}`})
  for(let i=0;!(await ev('window.ready===true'));i++){if(i>100)throw Error('페이지가 준비되지 않음');await new Promise(r=>setTimeout(r,100))}
  const px=await ev('!!window.cv')   // 픽셀아트 화면은 작은 원본만 받아 ffmpeg에서 4배로 키움(훨씬 빠르고 칸이 또렷함)
  const shot=async t=>{if(px)return Buffer.from((await ev(`seek(${t}),cv.toDataURL()`)).split(',')[1],'base64');await ev(`seek(${t})`);return Buffer.from((await cmd('Page.captureScreenshot',{format:'jpeg',quality:93})).data,'base64')}
  fs.mkdirSync(path.join(dir,'out'),{recursive:true})
  if(stills)for(const t of stills.split(','))fs.writeFileSync(path.join(dir,'out',`${name}-t${t}.${px?'png':'jpg'}`),await shot(+t))
  else{
    const sfx=await ev('window.SFX||null'),wav=path.join(prof,'s.wav');if(sfx)fs.writeFileSync(wav,sound(sfx,+dur))
    const ff=spawn('ffmpeg',['-y','-loglevel','error','-f','image2pipe','-c:v',px?'png':'mjpeg','-framerate',fps,'-i','-',...(sfx?['-i',wav,'-c:a','aac','-b:a','160k']:[]),...(px?['-vf','scale=1080:1920:flags=neighbor']:[]),'-c:v','libx264','-pix_fmt','yuv420p','-crf','19','-movflags','+faststart',path.join(dir,'out',name+(process.env.FROM?'-'+process.env.FROM:'')+'.mp4')],{stdio:['pipe','inherit','inherit']})
    const done=new Promise(r=>ff.on('close',r))
    for(let i=Math.round((process.env.FROM||0)*fps);i<dur*fps;i++)if(!ff.stdin.write(await shot(i/fps)))await new Promise(r=>ff.stdin.once('drain',r))
    ff.stdin.end();code=await done
  }
}catch(e){console.error(e);code=1}
await cmd('Browser.close').catch(()=>{});srv.close();setTimeout(()=>{try{fs.rmSync(prof,{recursive:true,force:true,maxRetries:5})}catch{}process.exit(code)},800)
