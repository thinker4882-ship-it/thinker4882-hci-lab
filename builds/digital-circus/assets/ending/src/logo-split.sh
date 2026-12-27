#!/bin/sh
# 결말 로고(logo/gung.jpg 1600x900)를 빈 브라운관 화면 / 해 / 글씨로 나눔 → v4/img/end/. 해와 글씨 크기를 게임에서 따로 정하려고.
cd "$(dirname "$0")/../../.." || exit 1
I=assets/ending/logo/gung.jpg O=v4/img/end
# 빈 화면: 로고 자리(y 160~720)를 아래쪽 빈 줄무늬 80px로 덮음
f='[0]split=8[b][a0][a1][a2][a3][a4][a5][a6];'; p='[b]'
for n in 0 1 2 3 4 5 6; do f="$f[a$n]crop=880:80:360:720[s$n];$p[s$n]overlay=360:$((160+n*80))[o$n];"; p="[o$n]"; done
ffmpeg -v error -y -i $I -filter_complex "$f${p}null" -q:v 2 $O/logo-screen.jpg
# 해·글씨: 화면 바탕 밝기를 빼서 까만 바탕에 빛만 남김 (게임에서 lighter로 겹침)
L='lutrgb=r=max(val-20\,0)*1.08:g=max(val-20\,0)*1.08:b=max(val-20\,0)*1.08'
ffmpeg -v error -y -i $I -vf "crop=600:340:500:166,$L" -q:v 2 $O/logo-sun.jpg
ffmpeg -v error -y -i $I -vf "crop=800:190:400:506,$L" -q:v 2 $O/logo-text.jpg
