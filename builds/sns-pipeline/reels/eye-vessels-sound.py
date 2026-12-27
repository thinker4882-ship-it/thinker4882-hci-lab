# 눈 속 핏줄 편 소리. 시각은 목소리 원본의 초(V가 화면의 초로 바꿈), eye-vessels.html의 장면과 맞춘다
import collage_sound as s
V=lambda x:x/1.4; O=38.15; D=40
s.film(D); s.waltz(D,[(V(18.9),V(21.5),0),(V(36.4),V(38.4),0),(V(38.4),V(O+6.5),.5)])   # '왜 안 보일까요?'와 '됐어, 빼'에서는 음악을 끊는다
for t in(.9,4.48,11.2,15.18,19.1,21.6,25.26,28.46,30.0,31.1,35.4,O,O+6.5,O+10.5,O+13.2): s.swish(V(t))
for t in(11.5,12.92,24,26.48,32.75,34.15,36.55,37.2,O+3.0,O+9.1,O+15.85): s.slap(V(t),.4)
for t in(19.76,19.93,20.1,27.6,O+11.96): s.slap(V(t),.2)
s.rip(V(37.15))                                                                              # 보고서 구기는 소리
for i in range(16): s.noise(V(1.8)+i*.07,.06,.12,700,4000,lambda x:(1-x)**2)                 # 핏줄이 뻗는 소리
for i in range(9): s.noise(V(22.1)+i*.13,.11,.10,1500,7000,lambda x:(1-x)*x*4)               # 붓질
for i in range(5): s.noise(V(O+14.4)+i*.13,.12,.14,1200,6000,lambda x:(1-x)*x*4)               # 지우는 소리
s.save('assets/eye-vessels')
