# 할아버지 편 앞부분: 영상 모델 클립을 목소리 문장에 맞춰 자르고 자막을 입힌다
import subprocess,sys
D='assets/blind-grandpa/'; SP=1.3   # 목소리 빠르기
src=sys.argv[1]; out=sys.argv[2]; cuts=[0]+[float(x) for x in sys.argv[3].split(',')]+[10]
# (목소리 시작·끝(원본 초), 쓸 컷 번호, 확대 여부)
L=[(0,4.2,0,0),(4.2,7.5,1,0),(7.5,10.7,0,1),(10.7,14.12,2,0),(14.12,17.2,3,0)]
CAP=[(0,1.7,'아흔 살 할아버지 방에'),(1.7,2.7,'모르는 사람들이'),(2.7,4.2,'걸어 들어왔습니다'),(4.2,5.55,'새가 날아다니고'),(5.55,7.5,'마차까지 지나갔어요'),(7.5,8.7,'이쯤 되면 다들'),(8.7,10.7,'할아버지를 의심하겠죠'),(10.7,12.28,'그런데 할아버지는'),(12.28,14.12,'이미 알고 있었습니다'),(14.12,15.0,'저거'),(15.0,17.0,'다 가짜라는 걸요')]
t=lambda s:f"0:{int(s//60):02d}:{s%60:05.2f}"
head="[Script Info]\nPlayResX: 720\nPlayResY: 1280\n[V4+ Styles]\nFormat: Name,Fontname,Fontsize,PrimaryColour,OutlineColour,BackColour,Bold,Outline,Shadow,Alignment,MarginL,MarginR,MarginV\nStyle: a,Malgun Gothic,54,&H00FFFFFF,&H00202020,&H80000000,1,4,1,2,40,40,330\n[Events]\nFormat: Layer,Start,End,Style,Text\n"
open(D+'cap.ass','w',encoding='utf-8').write(head+''.join(f"Dialogue: 0,{t(a/SP)},{t(b/SP)},a,{x}\n" for a,b,x in CAP))
f=[]
for i,(a,b,c,z) in enumerate(L):
    s,e=cuts[c]+.04,cuts[c+1]-.04; k=((b-a)/SP)/(e-s)
    zoom="crop=400:711:x='315-200*t/2.47':y=140," if z else ""
    f.append(f"[0:v]trim={s}:{e},setpts=(PTS-STARTPTS)*{k:.4f},{zoom}scale=720:1280,fps=30,setsar=1[v{i}]")
    f.append(f"[0:a]atrim={s}:{e},asetpts=PTS-STARTPTS,atempo={1/k:.4f},volume=0.3[a{i}]")
n=len(L); f.append(''.join(f"[v{i}][a{i}]" for i in range(n))+f"concat=n={n}:v=1:a=1[v][bg]")
f.append(f"[v]subtitles={D}cap.ass[vo];[1:a]atempo={SP},apad=pad_dur=1[vc];[bg][vc]amix=inputs=2:duration=first:normalize=0[ao]")
subprocess.run(['ffmpeg','-y','-loglevel','error','-i',D+src,'-i',D+'voice-hyunseok.mp3','-filter_complex',';'.join(f),'-map','[vo]','-map','[ao]','-c:v','libx264','-crf','18','-pix_fmt','yuv420p','-c:a','aac',out],check=True)
