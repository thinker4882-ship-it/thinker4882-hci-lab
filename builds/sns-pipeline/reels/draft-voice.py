# 초벌 두 편의 목소리를 이어 붙이고 자막 시각을 만든다: ../vendor/supertonic/python/python.exe -X utf8 draft-voice.py (numpy가 거기 있음) → assets/<이름>/voice.mp3, timeline.json
import json, subprocess, numpy as np
SR=44100
def load(p,af='anull'):
    "소리 파일을 1채널 숫자로 읽는다"
    return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',p,'-af',af,'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True,check=True).stdout,np.float32)
def trim(a):
    "앞뒤 빈 곳을 자르고 크기를 맞춘다. 쉬는 시간을 정확히 재려면 필요하다"
    i=np.flatnonzero(abs(a)>abs(a).max()*.03); a=a[max(0,i[0]-200):i[-1]+900]; return a/abs(a).max()*.8
def save(name,parts,caps,marks):
    "parts: (시작 초, 소리)"
    D=max(t+len(a)/SR for t,a in parts); out=np.zeros(int(D*SR)+1,np.float32)
    for t,a in parts: i=int(t*SR); out[i:i+len(a)]+=a[:len(out)-i]
    subprocess.run(['ffmpeg','-y','-v','error','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-b:a','160k',f'assets/{name}/voice.mp3'],input=out.tobytes(),check=True)
    json.dump({'dur':round(D,2),'caps':caps,'marks':marks},open(f'assets/{name}/timeline.json','w',encoding='utf8'),ensure_ascii=False,indent=1); print(name,round(D,2),marks)

# ── 같은 "그래": 두 부탁과 두 대답은 각각 같은 파일이다. 바뀌는 것은 사이의 빈 시간뿐
A='assets/same-yes/'; yes=trim(load(A+'yes.mp3','highpass=f=300,lowpass=f=3600')); ask=trim(load(A+'ask.wav'))
parts=[];caps=[];m={};t=0
def say(a,text='',gap=.3,mark=None):
    "조각을 붙이고 자막(/로 나눔)은 글자 수에 맞춰 시각을 나눈다"
    global t
    if mark: m[mark]=round(t,3)
    parts.append((t,a)); d=len(a)/SR; ch=text.split('/') if text else []; n=sum(map(len,ch)); c=0
    for x in ch: caps.append([round(t+d*c/n,3),x]); c+=len(x)
    t+=d; m[(mark or '_')+'_end']=round(t,3); t+=gap
v=lambda n:trim(load(f'{A}y{n:02}.wav'))
say(v(0),'둘 중에/*억지로 대답한 친구를/찾아보세요',.3)
say(ask,'나 토요일에 이사하는데/좀 도와줄래?',.6,'ask1'); say(yes,'그래.',.55,'yes1')
say(ask,'나 토요일에 이사하는데/좀 도와줄래?',1.8,'ask2'); say(yes,'그래.',.35,'yes2')
say(v(4),'2번 같죠?/그런데 두 대답/*같은 녹음입니다',.3,'same')
say(v(5),'제가 바꾼 건/대답하기 전의/*침묵뿐이에요',.15,'gap'); say(v(6),'0.6초/그리고 *1.8초',.3,'num')
say(v(7),'20~30대 101명에게도/이렇게 들려줬더니',.1,'study'); say(v(8),'침묵이 길어진 것만으로/기꺼이 도와줄 것 같다는/점수가',.05,'score'); say(v(9),'5.1점에서/*3.9점으로/뚝 떨어졌습니다',.3,'drop')
say(v(10),'말은 똑같이 "그래"였는데/*침묵을 듣고/마음을 짐작한 거죠',.4,'why')
say(v(11),'그나저나 저/토요일에 이사하는데/좀 도와주실래요?',1.8,'you'); say(v(12),'방금/*망설이셨죠?',.0,'end')
save('same-yes',parts+[(t+.5,np.zeros(10,np.float32))],caps,m)

# ── 퀴즈: 한 번에 뽑은 목소리를 1.35배로 줄이고, 답이 떠오를 자리에 빈 시간을 넣는다
SP=1.35; a=load('assets/quiz/voice-raw.mp3',f'atempo={SP}'); a=a/abs(a).max()*.8
cuts=[(2.85,.75),(4.5,.35)]   # (원본 초, 넣을 빈 시간). 자르는 곳은 소리가 없는 자리여야 첫소리가 안 잘린다
V=lambda x:round(x/SP+sum(g for c,g in cuts if x>=c),3)
ed=[0]+[c for c,_ in cuts]+[len(a)/SR*SP]; parts=[(V(s),a[int(s/SP*SR):int(e/SP*SR)]) for s,e in zip(ed,ed[1:])]
caps=[[V(s),x] for s,x in [(0,'3초 안에 답하세요'),(1.68,'프랑스의 수도는'),(3.12,'*지금 몇 시일까요?'),(4.96,'속으로 *파리, 하셨죠?'),(7.76,'문제가/끝나기도 전에요'),(9.84,'성격이 급해서가/아닙니다'),(11.76,'대화를 하려면'),(13,'그래야 하거든요'),(14.56,'상대 말이 끝나고'),(15.76,'내가 입을 떼기까지'),(17.44,'가장 흔한 틈이'),(18.8,'*0.2초'),(20.48,'그런데/그림 하나 보고'),(21.92,'이름을 대는 데만'),(23.2,'*0.6초쯤 걸립니다'),(25.36,'다 듣고 나서/준비하면'),(27.12,'*이미 늦어요'),(28.56,'그래서 퀴즈를 내면서'),(30,'뇌파를 재 봤더니'),(31.52,'답을 알 만한 단서가/나오고'),(33.36,'*0.5초쯤 만에'),(35.08,'벌써 대답을/준비하는 신호가'),(36.72,'잡혔습니다'),(37.96,'질문이 아직/*남아 있는데도요'),(40.4,'자, 이번엔'),(41.56,'*꼭 끝까지 듣고/답하세요'),(43.68,'일본의 수도는')]]
caps=[[t,x.replace('/','\n')] for t,x in caps]
save('quiz',parts,caps,{k:V(x) for k,x in dict(q=1.68,twist=3.12,paris=4.96,before=7.76,talk=9.84,turn=14.56,gap=18.8,name=20.48,six=23.2,late=27.12,eeg=28.56,clue=31.52,half=33.36,still=37.96,last=40.4,japan=43.68).items()})
