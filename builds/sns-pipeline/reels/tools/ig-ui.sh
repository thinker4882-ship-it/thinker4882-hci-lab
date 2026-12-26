#!/bin/sh
# 1080×1920 그림에 인스타가 가리는 곳을 덧그린다: sh tools/ig-ui.sh 입력 출력. 치수는 정웅 폰 캡처(12/26, 1026폭)를 1.0526배 한 값
R="drawbox=color=red@0.35:t=fill"; K="drawbox=color=black@0.6:t=fill"
ffmpeg -y -loglevel error -i "$1" -vf "$R:x=933:y=858:w=147:h=1062,$R:x=0:y=1613:w=933:h=307,$R:x=0:y=0:w=1080:h=130,$K:x=450:y=947:w=180:h=180,$K:x=489:y=810:w=102:h=102" -frames:v 1 "$2"
