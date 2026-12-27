#!/bin/sh
# 콜라주 편 렌더: sh render-film.sh <이름> <길이 초> <목소리 배속> [버전]. 메모리가 모자라면 앞에 LOW=1 (두 토막씩). 네 토막을 동시에 뽑아 잇고 assets/<이름>/의 voice.mp3·music.wav·fx.wav를 섞는다
cd "$(dirname "$0")" || exit 1
N=$1${4:+-$4}; D=$2; PAGE=$1.html${4:+?v=$4}; A=assets/$1${4:+/$4}; L=out/$N.txt; : > "$L"; P=""
for i in 0 1 2 3; do F=$(awk "BEGIN{printf \"%.1f\",int($D/4)*$i}"); T=$(awk "BEGIN{printf \"%.1f\",$i==3?$D:int($D/4)*($i+1)}"); FROM=$F node render.mjs "$PAGE" "$T" 30 & echo "file '$N-$F.mp4'" >> "$L"; P="$P out/$N-$F.mp4"; [ -n "$LOW" ] && [ $i = 1 ] && wait; done; wait
ffmpeg -y -loglevel error -f concat -i "$L" -i "$A/voice.mp3" -i "$A/music.wav" -i "$A/fx.wav" -filter_complex "[1:a]atempo=$3,apad,asplit[v][k];[2:a]volume=0.32[m];[m][k]sidechaincompress=threshold=0.05:ratio=3:release=250[md];[3:a]volume=0.55[f];[v][md][f]amix=inputs=3:duration=first:normalize=0,volume=5dB,alimiter=limit=0.85:level=0[a]" -map 0:v -map "[a]" -t "$D" -c:v libx264 -crf 23 -maxrate 9M -bufsize 18M -preset fast -pix_fmt yuv420p -c:a aac -b:a 160k -movflags +faststart "out/$N.mp4" && rm "$L" $P
