cd /tmp/claude-0/s/952685976591/scratchpad
ffmpeg -v error -y -i rice_cooker_1080p.mp4 -i film.wav -map 0:v -map 1:a -c:v libx264 -preset medium -crf 23 -maxrate 4M -bufsize 8M -pix_fmt yuv420p -c:a aac -b:a 192k -shortest -movflags +faststart rice_cooker_final.mp4
ls -la rice_cooker_final.mp4; ffprobe -v error -show_entries stream=codec_name,width,height,duration -of csv rice_cooker_final.mp4
ffmpeg -hide_banner -i rice_cooker_final.mp4 -vn -af ebur128=peak=true -f null - 2>&1 | grep -E "^ +I:|Peak:"
