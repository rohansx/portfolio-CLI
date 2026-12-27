#!/bin/bash
# Times a new git worktree until its page loads, by hand and with workz.
# Used in https://rohan.sh/blogs/6/git-worktree-nightmare-made-me-build-workz
# Run it inside a vite app with packages installed, a .env file, and workz on your path.
set -e
now() { date +%s%3N; }

# starts the app in folder $1 on port $2, waits for the page, then stops it
page() {
  npx --prefix "$1" vite "$1" --host 127.0.0.1 --port "$2" --strictPort >/dev/null 2>&1 &
  for _ in $(seq 500); do curl -s -o /dev/null "http://127.0.0.1:$2/" && break; sleep 0.02; done
  loaded=$(now)
  pkill -P $! 2>/dev/null; kill $! 2>/dev/null; wait $! 2>/dev/null || true
}

dir=$(mktemp -d)
start=$(now)
git worktree add -q -b timing-hand "$dir/hand"; made=$(now)
cp .env "$dir/hand/"; (cd "$dir/hand" && npm ci --ignore-scripts --no-audit --no-fund --prefer-offline >/dev/null); ready=$(now)
page "$dir/hand" 4310
echo "by hand  folder $((made - start)) ms, ready $((ready - start)) ms, page $((loaded - start)) ms"

start=$(now)
workz start timing-workz --isolated </dev/null >/dev/null 2>&1; ready=$(now)
tree=$(git worktree list | grep '\[timing-workz\]' | awk '{print $1}')
page "$tree" "$(grep '^PORT=' "$tree/.env.local" | cut -d= -f2)"
echo "workz    ready $((ready - start)) ms, page $((loaded - start)) ms"

echo "to clean up: git worktree remove --force $dir/hand; git worktree remove --force $tree; git branch -D timing-hand timing-workz"
