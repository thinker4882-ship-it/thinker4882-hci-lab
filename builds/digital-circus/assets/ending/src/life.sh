#!/bin/bash
# Flow 영상 7개 → 결말 영상 한 편(life.mp4). 사용: bash life.sh <원본 폴더> <결과 파일>  (원본 이름은 아래 표의 첫 칸.mp4)
# 표: 원본 | 시작(초) | 길이 | 느리게(배) | 소리(dB) | 앞 어두움 | 뒤 어두움
set -e
cd "$1"; : > list.txt
while read -r f ss len slow db fi fo; do
  d=$(awk "BEGIN{print $len*$slow}"); o=$(awk "BEGIN{print $d-0.5}")
  # 도트 통일: 672칸, 96색, 초당 12장
  v="setpts=$slow*(PTS-STARTPTS),fps=12,scale=672:378:flags=area,split[a][b];[a]palettegen=max_colors=96:stats_mode=full[p];[b][p]paletteuse=dither=none,scale=1344:756:flags=neighbor,format=yuv420p"
  [ $fi = 1 ] && v="$v,fade=in:d=0.5"; [ $fo = 1 ] && v="$v,fade=out:st=$o:d=0.5"
  if [ $f = 04352 ]; then   # 아이 장면: 원래 소리에 말이 들어가 캠핑의 새소리로 바꿈
    au="[1:a]atrim=0.1:1.3,asetpts=PTS-STARTPTS[x];[2:a]atrim=5.5:8,asetpts=PTS-STARTPTS[y];[x][y]acrossfade=d=0.2,highpass=f=1200,highpass=f=1200,volume=${db}dB"; ex="-i 04351.mp4 -i 04351.mp4"
  else au="[1:a]atrim=$ss:$(awk "BEGIN{print $ss+$len}"),asetpts=PTS-STARTPTS,volume=${db}dB"; ex="-i $f.mp4"; fi
  ffmpeg -v error -y -ss $ss -t $len -i $f.mp4 $ex -filter_complex "[0:v]$v[v];$au,alimiter=limit=0.5:level=0,afade=in:d=0.3,afade=out:st=$o:d=0.5,apad,atrim=0:$d[a]" -map "[v]" -map "[a]" -t $d -c:v libx264 -crf 20 -preset slow -c:a aac -b:a 128k -ar 48000 seg-$f.mp4 < /dev/null &
  pids="$pids $!"
  echo "file seg-$f.mp4" >> list.txt
done <<T
04338 1.9 6.5 1 0 1 1
04348 0 6.5 1 -4 1 1
04353 0.3 6.5 1 -7 1 1
04349 0.2 6.5 1 8 1 1
04350 0.4 7 1 7 1 1
04351 0 6.5 1 0 1 0
04352 0 2.05 1.7 0 0 0
T
for p in $pids; do wait $p; done   # 조각은 동시에 만들고, 하나라도 실패하면 멈춤
ffmpeg -v error -y -f concat -safe 0 -i list.txt -c copy -movflags +faststart "$2"
