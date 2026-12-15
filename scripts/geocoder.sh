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
[[ "${PELIAS_REIMPORT:-0}" == 1 ]] && rm -rf "$imported"
mkdir -p "$imported"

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

echo "== polylines extract"
if [[ ! -s "$data/polylines/extract.0sv" ]]; then
  # The pbf default whitelist drops living_street and unclassified, the tags most kampung lanes carry.
  job pelias-polylines bash -c 'set -euo pipefail; mkdir -p /data/polylines
    for f in /data/openstreetmap/*.osm.pbf; do
      pbf streets --highway-tags motorway,trunk,primary,secondary,tertiary,unclassified,residential,living_street,service,road "$f"
    done > /data/polylines/extract.0sv.part
    mv /data/polylines/extract.0sv.part /data/polylines/extract.0sv'
  rm -f "$imported/polylines"
fi

if [[ ! -e "$imported/schema" ]]; then
  echo "== create index"
  job pelias-schema node scripts/drop_index -f || true
  job pelias-schema ./bin/create_index
  touch "$imported/schema"
fi

for source in whosonfirst openstreetmap polylines; do
  if [[ ! -e "$imported/$source" ]]; then
    echo "== import $source"
    if [[ "$source" == polylines ]]; then
      compose exec -T pelias-elasticsearch curl -fsS -o /dev/null -X POST -H 'Content-Type: application/json' \
        'http://localhost:9200/pelias/_delete_by_query?refresh=true' -d '{"query":{"term":{"layer":"street"}}}'
    fi
    job "pelias-$source" ./bin/start
    touch "$imported/$source"
  fi
done

echo "== api"
compose up -d --wait pelias-api
echo "Pelias API: http://localhost:${PELIAS_API_PORT:-4000}/v1/search?text=Malioboro"
