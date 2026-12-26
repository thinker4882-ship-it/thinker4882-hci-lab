# 맹점 편 소리. 시각은 목소리 원본의 초(V가 화면의 초로 바꿈), blind-spot.html의 장면과 맞춘다
import collage_sound as s
V=lambda x:x/1.4
s.film(48.2); s.waltz(48.2,[(V(40.9),V(43.5),0),(V(43.5),V(53.1),.5),(V(53.1),V(60.4),0)])   # 들킨 순간과 '지금 멈추세요'에서는 음악을 끊는다
for t in(3.52,5.68,6.9,10.0,29.55,34.6,38.1,43.55): s.swish(V(t))
for t in(1.76,4.28,24.16): s.rip(V(t))
for t in(1.76,4.28,24.16,33.32,40.5,53.55): s.slap(V(t),.42)
for t in(12.7,14.4,28,43.65,45.13,46.77,50.65,64.6): s.slap(V(t),.22)
for i in range(20): s.noise(V(6.95)+.05+i*.06,.05,.14,400,2500,lambda x:(1-x)**3)   # 세포 직원들이 줄지어 서는 소리
for i in range(6): s.noise(V(17.2)+i*.08,.09,.14,900,5000,lambda x:(1-x)**2)          # 전선 꺼내는 소리
s.save('assets/blind-spot')
