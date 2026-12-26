#!/bin/sh
# 할아버지 편 전체 렌더: 네 토막을 동시에 뽑아 잇고 목소리·음악·종이 소리를 섞는다. 소리는 blind-room-sound.py가 먼저 만든다
cd "$(dirname "$0")" || exit 1
FROM=0.0 node render.mjs blind-room.html 8 30 & FROM=8 node render.mjs blind-room.html 15 30 & FROM=15 node render.mjs blind-room.html 23 30 & FROM=23 node render.mjs blind-room.html 30.5 30 & wait
A=assets/blind-collage
printf "file 'blind-room-0.0.mp4'\nfile 'blind-room-8.mp4'\nfile 'blind-room-15.mp4'\nfile 'blind-room-23.mp4'\n" > out/blind-room.txt
ffmpeg -y -loglevel error -f concat -i out/blind-room.txt -i $A/voice-full.mp3 -i $A/music.wav -i $A/fx.wav -filter_complex "[1:a]atempo=1.3,apad,asplit[v][k];[2:a]volume=0.32[m];[m][k]sidechaincompress=threshold=0.05:ratio=3:release=250[md];[3:a]volume=0.55[f];[v][md][f]amix=inputs=3:duration=first:normalize=0,volume=5dB,alimiter=limit=0.85:level=0[a]" -map 0:v -map "[a]" -t 30.5 -c:v libx264 -crf 23 -maxrate 9M -bufsize 18M -preset fast -pix_fmt yuv420p -c:a aac -b:a 160k -movflags +faststart out/blind-room.mp4 && rm out/blind-room.txt out/blind-room-0.0.mp4 out/blind-room-8.mp4 out/blind-room-15.mp4 out/blind-room-23.mp4
