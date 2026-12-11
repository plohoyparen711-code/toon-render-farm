#!/bin/bash
# 12-09: финал эп.4 на ферме. Ждёт конца Blender-этапа ep4_final.sh, гасит локальный Remotion, грузит 3D-сцены (ep4b),
# запускает ферму Ep4Elefanti60 и склеивает результат.
GH="/c/Program Files/GitHub CLI/gh.exe"
FARM="/c/Users/User/OneDrive/Изображения/ии/render_farm"
LOG="/c/Users/User/OneDrive/Изображения/ии/ice_age/blender/out/ep4/final_logs"
RUN="/c/Users/User/OneDrive/Изображения/ии/ice_age/blender/out/ep4/final_run.txt"
OUTF="C:/Users/User/OneDrive/Изображения/ии/econ_channel/video/out/ep4_final_1440p60.mp4"
TAG=out-ep4-final
until [ -f "$LOG/remotion.log" ] || grep -q "FAILED" "$RUN" 2>/dev/null; do sleep 20; done
if [ ! -f "$LOG/remotion.log" ]; then echo "BLENDER FAILED — stop"; exit 1; fi
sleep 5
powershell -NoProfile -Command "Get-CimInstance Win32_Process | Where-Object { \$_.CommandLine -like '*Ep4Elefanti60*' } | ForEach-Object { taskkill /T /F /PID \$_.ProcessId }" ; echo "local remotion stopped"
cat "$LOG/A.txt" "$LOG/B.txt"
cd "$FARM"
until grep -q "UPLOADED" /c/Users/User/AppData/Local/Temp/claude/s/131918316119/scratchpad/pack4a.log 2>/dev/null; do sleep 20; done
PART_MB=150 UP_THREADS=4 python tools/pack_assets.py --only ep4b || { echo "PACK FAILED"; exit 1; }
"$GH" workflow run render.yml -f comp=Ep4Elefanti60 -f out_tag=$TAG -f frames=all -f crf=16 || { echo "DISPATCH FAILED"; exit 1; }
sleep 20
ID=$("$GH" run list --workflow=render.yml --limit 1 --json databaseId -q '.[0].databaseId'); echo "run $ID"
"$GH" run watch "$ID" --interval 60 --exit-status > /dev/null; echo "run status $?"
"$GH" run view "$ID" --json jobs -q '.jobs[] | "\(.name) \(.conclusion)"'
python tools/finish.py $TAG "$OUTF" && echo "FINAL READY $OUTF"
ffprobe -v error -show_entries format=duration -of csv=p=0 "$OUTF"
ffmpeg -hide_banner -i "$OUTF" -af ebur128=peak=true -f null - 2>&1 | grep -E "I:|Peak:" | tail -2
echo ALLDONE
