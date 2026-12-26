# 할아버지 편 소리: 잔잔한 왈츠(뜯는 현, 직접 합성)와 종이 소리. 외부 음원을 쓰지 않아 저작권 걱정이 없다
import numpy as np, wave
SR=44100; D=30.5; N=int(SR*D); rng=np.random.default_rng(3); mus=np.zeros(N+SR*3); fx=np.zeros(N+SR*3)
def pluck(m,t,v,dur=1.6,bright=.5):
    "뜯는 현 소리 하나를 t초에 얹는다 (배음을 더하고 높은 배음일수록 빨리 사라지게)"
    f=440*2**((m-69)/12); x=np.arange(int(SR*dur))/SR
    s=sum(bright**(k-1)*np.sin(2*np.pi*f*k*x)*np.exp(-x*(2.2+1.6*k)) for k in range(1,7) if f*k<9000)
    i=int(t*SR); s*=np.minimum(1,x*400)*v
    if i<N: mus[i:i+len(s)]+=s
beat=60/158; CH=[(45,[57,60,64]),(40,[56,59,62]),(45,[57,60,64]),(38,[57,62,65]),(45,[57,60,64]),(40,[56,59,64]),(41,[57,60,65]),(40,[56,59,62])]
MEL=[76,None,72,74,71,None,72,None,69,77,74,None,76,72,None,71,68,71,72,None,69,71,None,None]
b=0
while b*beat<D-1.2:
    bar=int(b//3); root,ch=CH[bar%8]; t=b*beat; quiet=.35 if 16.0<t<19.3 else 1   # 앞이 안 보이는 대목은 비운다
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
for t in(1.3,3.4,4.5,5.95,11.05,13.22,15.17,17.83,19.0,21.27,22.3): swish(t)
for t in(6.9,7.1,7.32,7.52,7.7): slap(t,.34)
for t in(9.64,21.5,22.48): slap(t,.22)
for t in(12.06,12.36,12.56,12.74,24.17): rip(t)
slap(24.17,.4); slap(28.36,.5); slap(28.64,.2); slap(29.3,.3)
for i in range(8): noise(4.45+i*.17,.05,.16,500,2500,lambda x:(1-x)**3)      # 말발굽
for i in range(16): noise(19.3+i*.105,.03,.10,1500,6000,lambda x:(1-x)**2)   # 영사기
for i in range(5): noise(3.45+i*.13,.09,.12,800,4000,lambda x:np.sin(np.pi*x)) # 날갯짓
for name,a in(('music',mus),('fx',fx)):
    a=a[:N]/max(1,abs(a[:N]).max()); w=wave.open(f'assets/blind-collage/{name}.wav','wb'); w.setparams((1,2,SR,N,'NONE','')); w.writeframes((a*32000).astype(np.int16).tobytes()); w.close(); print(name,abs(a).max().round(2))
