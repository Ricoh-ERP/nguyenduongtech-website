#!/bin/sh
set -eu

SCRIPT_DIR=$(CDPATH= cd -- "$(dirname -- "$0")" && pwd)
cd "$SCRIPT_DIR"

HEALTH_TIMEOUT=180

echo "Building Docker images..."
docker compose build

echo "Recreating Compose services..."
docker compose up -d --force-recreate

SERVICES=$(docker compose config --services)
echo "Waiting for services to become healthy (timeout: ${HEALTH_TIMEOUT}s)..."
elapsed=0
while [ "$elapsed" -lt "$HEALTH_TIMEOUT" ]; do
  all_healthy=true

  for service in $SERVICES; do
    container=$(docker compose ps -q "$service")
    if [ -z "$container" ]; then
      all_healthy=false
      continue
    fi

    status=$(docker inspect --format '{{if .State.Health}}{{.State.Health.Status}}{{else}}{{.State.Status}}{{end}}' "$container" 2>/dev/null || true)
    case "$status" in
      healthy) ;;
      unhealthy|exited|dead)
        echo "Error: service '$service' entered state '$status'. Recent logs:" >&2
        docker compose logs --no-color --tail=80 "$service" >&2
        exit 1
        ;;
      *) all_healthy=false ;;
    esac
  done

  if [ "$all_healthy" = true ]; then
    echo "All Compose services are healthy."
    docker compose ps
    exit 0
  fi

  sleep 3
  elapsed=$((elapsed + 3))
done

echo "Error: services did not become healthy within ${HEALTH_TIMEOUT}s. Recent logs:" >&2
docker compose logs --no-color --tail=80 >&2
exit 1
