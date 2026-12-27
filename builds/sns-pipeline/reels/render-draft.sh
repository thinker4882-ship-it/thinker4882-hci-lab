#!/bin/sh
# 초벌 렌더(목소리만 얹음): sh render-draft.sh <이름> → out/draft-<이름>.mp4. 세 토막을 동시에 뽑아 잇는다
cd "$(dirname "$0")" || exit 1
N=$1; D=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "assets/$N/voice.mp3"); L=out/draft-$N.txt; : > "$L"; P=""
for i in 0 1 2; do F=$((${D%.*}/3*i)); T=$([ $i = 2 ] && echo "$D" || echo $((${D%.*}/3*(i+1)))); FROM=$F.0 node render.mjs "draft.html?v=$N" "$T" 30 & echo "file 'draft-$N-$F.0.mp4'" >> "$L"; P="$P out/draft-$N-$F.0.mp4"; done; wait
ffmpeg -y -loglevel error -f concat -i "$L" -i "assets/$N/voice.mp3" -c:v copy -c:a aac -b:a 160k -shortest -movflags +faststart "out/draft-$N.mp4" && rm "$L" $P
