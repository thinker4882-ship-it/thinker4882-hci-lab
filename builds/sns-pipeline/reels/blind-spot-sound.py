# 맹점 편 소리. 시각은 blind-spot.html의 장면에 맞춘다
import collage_sound as s
D=38
s.film(D); s.waltz(D,[(24.0,25.9,0),(25.9,34.5,.5)])   # 들킨 순간은 음악을 끊고, 실험 화면은 반주만
for t in(2.5,4.05,5.0,14.45,19.15,21.65,25.95,34.55): s.swish(t)
for t in(1.32,3.1,3.2,13.32): s.rip(t)
for t in(1.32,3.1,13.32,18.2,23.45): s.slap(t,.42)
for t in(26.0,27.6,29.05,30.3): s.slap(t,.2)
for i in range(20): s.noise(5.15+i*.07,.05,.14,400,2500,lambda x:(1-x)**3)   # 세포 직원들이 줄지어 서는 소리
for i in range(6): s.noise(8.85+i*.09,.09,.14,900,5000,lambda x:(1-x)**2)     # 전선 감기는 소리
for t in(21.9,22.2,22.5): s.slap(t,.12)
s.save('assets/blind-spot')
