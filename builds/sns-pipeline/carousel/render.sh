#!/bin/sh
# ramen.html의 장마다 1080×1350 PNG를 뽑는다 (Edge 헤드리스, 설치 없이 윈도우 기본 브라우저 사용).
# 사용: sh render.sh   → out/ramen-01.png ~ ramen-10.png
cd "$(dirname "$0")"
EDGE="/c/Program Files (x86)/Microsoft/Edge/Application/msedge.exe"
mkdir -p out && rm -f out/*.png
URL="file:///$(pwd -W)/ramen.html"
for i in 1 2 3 4 5 6 7 8 9 10; do
  n=$(printf %02d $i)
  for try in 1 2 3; do   # Edge가 가끔 파일을 안 남겨서 최대 3번 시도
    [ -f "out/ramen-$n.png" ] && break
    "$EDGE" --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=1 \
      --virtual-time-budget=6000 --window-size=1080,1350 \
      --screenshot="$(pwd -W)/out/ramen-$n.png" "$URL?s=$i" 2>/dev/null
  done
done
sleep 3; ls out   # Edge가 종료 뒤에 파일을 쓰는 경우가 있어 잠깐 기다림
