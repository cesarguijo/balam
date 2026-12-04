#!/usr/bin/env bash
# Starts the Firebase emulators and fills them with the sample data, so
# Live Server is ready to use with a single command: npm run dev
#
# Stop it with Ctrl+C: the emulators save their data in emulator-data/.

# Waits until the emulators answer, then runs the seed. It runs in the
# background (&) so the emulators can stay in the foreground and receive
# Ctrl+C. It gives up after 60 seconds if they never start.
(
  for _ in $(seq 60); do
    if curl -s 127.0.0.1:8080 > /dev/null && curl -s 127.0.0.1:9099 > /dev/null; then
      npm run seed
      exit
    fi
    sleep 1
  done
  echo "The emulators did not start: the seed was not run."
) &

npm run emulators
