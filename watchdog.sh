#!/bin/bash
cd /home/z/my-project
echo "[$(date '+%H:%M:%S')] Watchdog started" >> /home/z/my-project/watchdog.log

start_server() {
  NODE_OPTIONS="--max-old-space-size=512" ./node_modules/.bin/next start -p 3000 > /home/z/my-project/dev.log 2>&1 &
  echo $!
}

# Start initial server
PID=$(start_server)
sleep 6

while true; do
  # Check if server responds
  HTTP=$(curl -s -o /dev/null -w "%{http_code}" --max-time 5 http://localhost:3000/ 2>/dev/null)
  if [ "$HTTP" != "200" ]; then
    echo "[$(date '+%H:%M:%S')] Server down (HTTP=$HTTP), restarting..." >> /home/z/my-project/watchdog.log
    pkill -9 -f "next start" 2>/dev/null
    sleep 2
    PID=$(start_server)
    sleep 6
    echo "[$(date '+%H:%M:%S')] Restarted (PID=$PID)" >> /home/z/my-project/watchdog.log
  fi
  sleep 3
done
