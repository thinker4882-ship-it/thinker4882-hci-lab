#!/bin/sh
# 캐러셀 HTML의 장마다 1080×1350 PNG를 뽑는다 (Edge 헤드리스, 설치 없이 윈도우 기본 브라우저 사용).
# 사용: sh render.sh ramen-manpyeong 10   → out/ramen-manpyeong-01.png …
#       sh render.sh procrastination-cover 3 1440   → 높이 1440(3:4, 12/19부터 새 글 기본)
#       (인자 없으면 ramen 10장, 높이 1350)
cd "$(dirname "$0")"
NAME="${1:-ramen}"; COUNT="${2:-10}"; H="${3:-1350}"
EDGE="/c/Program Files (x86)/Microsoft/Edge/Application/msedge.exe"
mkdir -p out && rm -f out/"$NAME"-[0-9][0-9].png
URL="file:///$(pwd -W)/$NAME.html"
i=1
while [ $i -le "$COUNT" ]; do
  n=$(printf %02d $i)
  for try in 1 2 3; do   # Edge가 가끔 파일을 안 남겨서 최대 3번 시도
    [ -f "out/$NAME-$n.png" ] && break
    "$EDGE" --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=1 \
      --virtual-time-budget=6000 --window-size=1080,$H \
      --screenshot="$(pwd -W)/out/$NAME-$n.png" "$URL?s=$i" 2>/dev/null
    sleep 1
  done
  i=$((i+1))
done
ls out | grep -E "^$NAME-[0-9]{2}.png"
