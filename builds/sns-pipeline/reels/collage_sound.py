# 콜라주 편 공통 소리: 잔잔한 왈츠(뜯는 현, 직접 합성)와 종이 소리. film(길이)를 먼저 부른다. 외부 음원을 쓰지 않아 저작권 걱정이 없다
import numpy as np, wave
SR=44100; rng=np.random.default_rng(3); N=0; mus=fx=None
def film(D):
    "빈 소리판을 길이 D초로 만든다"
    global N,mus,fx; N=int(SR*D); mus=np.zeros(N+SR*3); fx=np.zeros(N+SR*3)
def pluck(m,t,v,dur=1.6,bright=.5):
    "뜯는 현 소리 하나를 t초에 얹는다 (배음을 더하고 높은 배음일수록 빨리 사라지게)"
    f=440*2**((m-69)/12); x=np.arange(int(SR*dur))/SR
    s=sum(bright**(k-1)*np.sin(2*np.pi*f*k*x)*np.exp(-x*(2.2+1.6*k)) for k in range(1,7) if f*k<9000)
    i=int(t*SR); s*=np.minimum(1,x*400)*v
    if i<N: mus[i:i+len(s)]+=s
beat=60/158; CH=[(45,[57,60,64]),(40,[56,59,62]),(45,[57,60,64]),(38,[57,62,65]),(45,[57,60,64]),(40,[56,59,64]),(41,[57,60,65]),(40,[56,59,62])]
MEL=[76,None,72,74,71,None,72,None,69,77,74,None,76,72,None,71,68,71,72,None,69,71,None,None]
def waltz(D,quiets=()):
    "왈츠를 깐다. quiets: (시작, 끝, 세기) 0이면 멈춤, 1보다 작으면 가락 없이 반주만"
    b=0
    while b*beat<D-1.2:
        bar=int(b//3); root,ch=CH[bar%8]; t=b*beat; quiet=next((q for a,z,q in quiets if a<t<z),1)
        if quiet==0: b+=1; continue
        if b%3==0: pluck(root,t,.30,1.8,.4)
        else: [pluck(c,t+j*.008,.075*quiet,.7,.45) for j,c in enumerate(ch)]
        m=MEL[b%24]
        if m and quiet==1: pluck(m,t,.13,1.3,.35)
        b+=1
    for m in(45,57,64,69,76): pluck(m,D-1.25,.2,2.2,.4)
def noise(t,d,v,lo,hi,shape):
    "걸러 낸 잡음 한 덩어리: 종이 스치는 소리와 찢는 소리"
    n=int(d*SR); s=np.fft.rfft(rng.standard_normal(n)); f=np.fft.rfftfreq(n,1/SR); s*=np.exp(-((np.log(f+1)-np.log((lo*hi)**.5))/np.log(hi/lo)*2)**2); s=np.fft.irfft(s,n); s/=abs(s).max(); x=np.linspace(0,1,n); i=int(t*SR); fx[i:i+n]+=s*shape(x)*v
swish=lambda t,v=.30:noise(t-.09,.28,v,500,5000,lambda x:np.sin(np.pi*x)**2)
slap=lambda t,v=.32:(noise(t,.09,v,300,4000,lambda x:(1-x)**3),noise(t,.12,v*.9,60,300,lambda x:(1-x)**2))
rip=lambda t,v=.26:noise(t,.42,v,1500,9000,lambda x:(1-x)*(.5+.5*np.sign(np.sin(x*95+np.sin(x*30)*3))))
def save(folder):
    "music.wav와 fx.wav로 쓴다"
    for name,a in(('music',mus),('fx',fx)):
        a=a[:N]/max(1,abs(a[:N]).max()); w=wave.open(f'{folder}/{name}.wav','wb'); w.setparams((1,2,SR,N,'NONE','')); w.writeframes((a*32000).astype(np.int16).tobytes()); w.close(); print(name,abs(a).max().round(2))
