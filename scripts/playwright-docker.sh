#!/usr/bin/env bash
# Runs a command inside the official Playwright image used to run the smoke specs,
# the same image CI uses. Keep the tag equal to the @playwright/test version
# in package-lock.json: the browser build is part of what the specs measure.
#
# Run it from the repo root (npm scripts do): the current directory is what
# gets mounted.
#
#   ./scripts/playwright-docker.sh npm run test:smoke
set -euo pipefail
IMAGE="mcr.microsoft.com/playwright:v1.61.1-noble"
ROOT="$PWD"
TTY=()
[ -t 1 ] && TTY=(-t)
exec docker run --rm "${TTY[@]}" --ipc=host --network=host \
  -u "$(id -u):$(id -g)" -e HOME=/tmp -e CI \
  -v "$ROOT:$ROOT" -w "$ROOT" "$IMAGE" "$@"
