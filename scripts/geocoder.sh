#!/usr/bin/env bash
# Loads the Pelias data that next-router/geocoder/pelias.json names and starts the geocoder.
# Starts only pelias-* containers. Each stage skips work that is already done, so rerunning is safe.
# PELIAS_REIMPORT=1 drops the index and imports again.
set -euo pipefail

root="$(cd "$(dirname "$0")/.." && pwd)"
cd "$root/next-router"

data="$root/next-router/pelias-data"

compose() { docker compose --profile geocoder --profile geocoder-import "$@"; }
job() { compose run --rm -T "$@"; }

mkdir -p "$data/elasticsearch" "$data/whosonfirst" "$data/openstreetmap"

echo "== elasticsearch"
compose up -d --wait pelias-elasticsearch

imported="$data/imported"
[[ "${PELIAS_REIMPORT:-0}" == 1 ]] && rm -f "$imported"

echo "== whosonfirst download"
if ! ls "$data/whosonfirst/sqlite/"*.db >/dev/null 2>&1; then
  job pelias-whosonfirst ./bin/download
fi

echo "== openstreetmap download"
if ! ls "$data/openstreetmap/"*.osm.pbf >/dev/null 2>&1; then
  job pelias-openstreetmap ./bin/download
fi

echo "== placeholder build"
if [[ ! -s "$data/placeholder/store.sqlite3" ]]; then
  job pelias-placeholder ./cmd/extract.sh
  job pelias-placeholder ./cmd/build.sh
fi

if [[ ! -e "$imported" ]]; then
  echo "== import"
  job pelias-schema node scripts/drop_index -f || true
  job pelias-schema ./bin/create_index
  job pelias-whosonfirst ./bin/start
  job pelias-openstreetmap ./bin/start
  touch "$imported"
fi

echo "== api"
compose up -d --wait pelias-api
echo "Pelias API: http://localhost:${PELIAS_API_PORT:-4000}/v1/search?text=Malioboro"
