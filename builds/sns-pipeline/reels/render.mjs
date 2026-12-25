// HTML의 window.seek(초)를 한 장씩 찍어 mp4로 묶는다. 설치 없이 Edge + ffmpeg만 쓴다.
// 사용: node render.mjs blind-3d.html 20 [fps] [찍을 초들 "1,3,8" = 낱장만]
import {spawn} from 'node:child_process';import http from 'node:http';import fs from 'node:fs';import path from 'node:path';import os from 'node:os'
const [file,dur,fps=30,stills]=process.argv.slice(2),dir=import.meta.dirname,name=path.basename(file,'.html')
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
let code=0
try{
  await cmd('Emulation.setDeviceMetricsOverride',{width:1080,height:1920,deviceScaleFactor:1,mobile:false})
  await cmd('Page.navigate',{url:`http://127.0.0.1:${srv.address().port}/${file}`})
  for(let i=0;!(await ev('window.ready===true'));i++){if(i>100)throw Error('페이지가 준비되지 않음');await new Promise(r=>setTimeout(r,100))}
  const shot=async t=>{await ev(`seek(${t})`);return Buffer.from((await cmd('Page.captureScreenshot',{format:'jpeg',quality:93})).data,'base64')}
  fs.mkdirSync(path.join(dir,'out'),{recursive:true})
  if(stills)for(const t of stills.split(','))fs.writeFileSync(path.join(dir,'out',`${name}-t${t}.jpg`),await shot(+t))
  else{
    const ff=spawn('ffmpeg',['-y','-loglevel','error','-f','image2pipe','-c:v','mjpeg','-framerate',fps,'-i','-','-c:v','libx264','-pix_fmt','yuv420p','-crf','19','-movflags','+faststart',path.join(dir,'out',name+'.mp4')],{stdio:['pipe','inherit','inherit']})
    const done=new Promise(r=>ff.on('close',r))
    for(let i=0;i<dur*fps;i++)if(!ff.stdin.write(await shot(i/fps)))await new Promise(r=>ff.stdin.once('drain',r))
    ff.stdin.end();code=await done
  }
}catch(e){console.error(e);code=1}
await cmd('Browser.close').catch(()=>{});srv.close();setTimeout(()=>{fs.rmSync(prof,{recursive:true,force:true,maxRetries:5});process.exit(code)},800)
