#!/usr/bin/env bash
# End-to-end test of dashboard sign-in against the real Django backend, in Chrome.
#   scripts/e2e-dashboard.sh [screenshot-dir]
# Set COLOR_SCHEME=light or COLOR_SCHEME=dark to take the screenshots in that theme.
# Set E2E_API_PORT, E2E_DASHBOARD_PORT, and E2E_CHROME_PORT to run beside another copy of this script.
# Creates a throwaway database with no users, starts Django and the dashboard on spare ports,
# runs scripts/e2e/first-admin.mjs (which creates the master admin the other scripts sign in with), language.mjs, signin.mjs,
# tour.mjs, stops.mjs, setup.mjs, routes.mjs, and assistant.mjs, and removes everything it created, even when a step fails.
# Needs: PostgreSQL reachable with the credentials in next-router/.env, next-router/backend/.venv, next-router/dashboard/node_modules, Chrome.
set -euo pipefail
root="$(cd "$(dirname "$0")/.." && pwd)"
out="${1:-$(mktemp -d)}"
mkdir -p "$out"

[[ -f "$root/next-router/.env" ]] && { set -a; . "$root/next-router/.env"; set +a; }
export POSTGRES_DB="nextsci_e2e_$$"
email="e2e-admin@example.com"
password="e2e-$$-route-test"
api_port="${E2E_API_PORT:-8777}" dash_port="${E2E_DASHBOARD_PORT:-5199}" cdp_port="${E2E_CHROME_PORT:-9333}"
chrome="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
profiles=()
pids=()

cleanup() {
  for pid in "${pids[@]}"; do kill "$pid" 2>/dev/null || true; done
  sleep 1
  PGPASSWORD="${POSTGRES_PASSWORD:-}" dropdb --if-exists -h "${POSTGRES_HOST:-localhost}" -p "${POSTGRES_PORT:-5432}" -U "${POSTGRES_USER:-postgres}" "$POSTGRES_DB" 2>/dev/null || true
  rm -rf "${profiles[@]}"
}
trap cleanup EXIT

for port in $api_port $dash_port $cdp_port; do
  if lsof -nP -iTCP:"$port" -sTCP:LISTEN >/dev/null 2>&1; then echo "port $port is busy; stop what uses it and retry" >&2; exit 1; fi
done

wait_for() {
  for _ in $(seq 60); do curl -s -o /dev/null "$1" && return 0; sleep 0.5; done
  echo "timed out waiting for $1" >&2; return 1
}

echo "== backend on :$api_port with database $POSTGRES_DB"
PGPASSWORD="${POSTGRES_PASSWORD:-}" createdb -h "${POSTGRES_HOST:-localhost}" -p "${POSTGRES_PORT:-5432}" -U "${POSTGRES_USER:-postgres}" "$POSTGRES_DB"
cd "$root/next-router/backend"
.venv/bin/python manage.py migrate -v0
.venv/bin/python manage.py runserver "$api_port" >"$out/backend.log" 2>&1 &
pids+=($!)

echo "== dashboard on :$dash_port"
cd "$root/next-router/dashboard"
# Run the vite binary itself: killing npx would leave vite holding the port after the script exits.
API_PROXY_TARGET="http://localhost:$api_port" node_modules/.bin/vite --port "$dash_port" --strictPort >"$out/dashboard.log" 2>&1 &
pids+=($!)

# Each test script gets a fresh browser on a new profile, so no localStorage or session leaks between scripts.
chrome_pid=""
start_chrome() {
  if [ -n "$chrome_pid" ]; then kill "$chrome_pid" 2>/dev/null || true; fi
  for _ in $(seq 40); do curl -s -o /dev/null "http://localhost:$cdp_port/json/version" || break; sleep 0.25; done
  profiles+=("$(mktemp -d)")
  "$chrome" --headless=new --disable-gpu --remote-debugging-port="$cdp_port" --user-data-dir="${profiles[-1]}" about:blank >/dev/null 2>&1 &
  chrome_pid=$!
  pids+=("$chrome_pid")
  wait_for "http://localhost:$cdp_port/json/version"
}

wait_for "http://localhost:$api_port/admin/login/"
wait_for "http://localhost:$dash_port/"
start_chrome

echo "== first visit: create the master admin"
node "$root/scripts/e2e/first-admin.mjs" "$cdp_port" "http://localhost:$dash_port/" "$out" "$email" "$password"
echo "== English and Indonesian switch"
node "$root/scripts/e2e/language.mjs" "http://localhost:$dash_port/sign-in"
echo "== sign-in flow"
start_chrome
node "$root/scripts/e2e/signin.mjs" "$cdp_port" "http://localhost:$dash_port/" "$out" "$email" "$password"
echo "== tour of every screen on the mock data"
node "$root/scripts/e2e/tour.mjs" "$cdp_port" "http://localhost:$dash_port/" "$out" "$email" "$password"
echo "== stops: import, address review, and stop CRUD"
start_chrome
node "$root/scripts/e2e/stops.mjs" "$cdp_port" "http://localhost:$dash_port/" "$out" "$email" "$password"
echo "== manual setup: checklist, depot, drivers, vehicles"
start_chrome
node "$root/scripts/e2e/setup.mjs" "$cdp_port" "http://localhost:$dash_port/" "$out" "$email" "$password"
echo "== routes: plan, edit, send, and run the day"
start_chrome
node "$root/scripts/e2e/routes.mjs" "$cdp_port" "http://localhost:$dash_port/" "$out" "$email" "$password"
echo "== the dispatch agent's first day"
start_chrome
node "$root/scripts/e2e/assistant.mjs" "$cdp_port" "http://localhost:$dash_port/" "$out" "$email" "$password"
echo "screenshots and logs: $out"
