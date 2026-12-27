# 눈 속 핏줄 편 소리. 사용: python eye-vessels-sound.py [a|b]. 시각은 목소리 원본의 초(V가 화면의 초로 바꿈), eye-vessels.html의 장면과 맞춘다
import sys, collage_sound as s
VER=(sys.argv[1:] or [''])[0]
V=lambda x:x/1.4; O=38.15; X={'a':41.57,'b':56.84}.get(VER); D={'a':36.7,'b':47.6}.get(VER,40)
Q=lambda w:w+34.73                                                                           # B의 새 녹음 속 초
swish,slap,soft,wipe,quiet={
 'a':([O,O+1.6],[O+2.04],[],0,[]),
 'b':([O,Q(7.34),Q(12.6),Q(16.44),Q(20.04)],[Q(4.96),Q(15.04),Q(16.92),Q(18.84),Q(20.8)],[Q(10),Q(14.3),Q(14.7),Q(15.1),Q(15.6)],0,[(V(Q(5.5)),V(Q(7.3)),0)]),
 '':([O,O+6.5,O+10.5,O+13.2],[O+3.0,O+9.1,O+15.85],[O+11.96],O+14.4,[(V(38.4),V(O+6.5),.5)])}[VER]
if X: swish+=[X,X+5]; slap+=[X+7.76]; soft+=[X+3.6]; wipe=X+6.5
s.film(D); s.waltz(D,[(V(18.9),V(21.5),0),(V(36.4),V(38.4),0)]+quiet)                        # '왜 안 보일까요?'와 '됐어, 빼'에서는 음악을 끊는다
for t in [.9,4.48,11.2,15.18,19.1,21.6,25.26,28.46,30.0,31.1,35.4]+swish: s.swish(V(t))
for t in [11.5,12.92,24,26.48,32.75,34.15,36.55,37.2]+slap: s.slap(V(t),.4)
for t in [19.76,19.93,20.1,27.6]+soft: s.slap(V(t),.2)
s.rip(V(37.15))                                                                              # 보고서 구기는 소리
for i in range(16): s.noise(V(1.8)+i*.07,.06,.12,700,4000,lambda x:(1-x)**2)                 # 핏줄이 뻗는 소리
for i in range(9): s.noise(V(22.1)+i*.13,.11,.10,1500,7000,lambda x:(1-x)*x*4)               # 붓질
for i in range(5): s.noise(V(wipe)+i*.13,.12,.14,1200,6000,lambda x:(1-x)*x*4)               # 지우는 소리
s.save('assets/eye-vessels'+('/'+VER if VER else ''))
