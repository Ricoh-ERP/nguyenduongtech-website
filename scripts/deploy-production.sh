#!/usr/bin/env bash
set -Eeuo pipefail

repo_dir="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")/.." && pwd)"
compose_file="${COMPOSE_FILE:-docker-compose.yml}"
health_timeout="${DEPLOY_HEALTH_TIMEOUT:-180}"
container_name="${FRONTEND_CONTAINER_NAME:-ai_enterprise_frontend}"

if [[ "$compose_file" != /* ]]; then
  compose_file="$repo_dir/$compose_file"
fi

if [[ ! -f "$repo_dir/.env" ]]; then
  printf 'Missing production environment file: %s/.env\n' "$repo_dir" >&2
  exit 1
fi
if [[ ! -f "$compose_file" ]]; then
  printf 'Compose file not found: %s\n' "$compose_file" >&2
  exit 1
fi
if ! docker info >/dev/null 2>&1; then
  printf 'Docker daemon is not available.\n' >&2
  exit 1
fi

compose_args=(--env-file "$repo_dir/.env" -f "$compose_file")
if ! docker compose "${compose_args[@]}" config --services | grep -Fxq frontend; then
  printf 'The selected Compose file does not define the frontend service.\n' >&2
  exit 1
fi

timestamp="$(date -u +%Y%m%d-%H%M%S)"
rollback_ref=""
target_image_ref="$(docker compose "${compose_args[@]}" config --format json | node -e '
  let input = "";
  process.stdin.setEncoding("utf8");
  process.stdin.on("data", (chunk) => { input += chunk; });
  process.stdin.on("end", () => {
    const compose = JSON.parse(input);
    process.stdout.write(compose.services?.frontend?.image || "");
  });
')"
if [[ -z "$target_image_ref" ]]; then
  printf 'Could not determine the frontend image reference from Compose.\n' >&2
  exit 1
fi

if docker container inspect "$container_name" >/dev/null 2>&1; then
  previous_image_id="$(docker inspect --format '{{.Image}}' "$container_name")"
  image_repo="${target_image_ref%:*}"
  rollback_ref="${image_repo}:rollback-${timestamp}"
  docker image tag "$previous_image_id" "$rollback_ref"
  printf 'Saved current frontend as %s\n' "$rollback_ref"
fi

build_log="$(mktemp "${TMPDIR:-/tmp}/nd-system-frontend-build.XXXXXX")"
chmod 600 "$build_log"
if ! docker compose "${compose_args[@]}" build --quiet frontend >"$build_log" 2>&1; then
  printf 'Frontend build failed. Build log retained at %s\n' "$build_log" >&2
  exit 1
fi
rm -f "$build_log"

restore_previous() {
  if [[ -z "$rollback_ref" || -z "$target_image_ref" ]]; then
    printf 'No previous frontend image is available for automatic rollback.\n' >&2
    return 1
  fi

  printf 'Restoring frontend image %s\n' "$rollback_ref" >&2
  docker image tag "$rollback_ref" "$target_image_ref"
  docker compose "${compose_args[@]}" up \
    --remove-orphans --no-deps --no-build --pull never -d --force-recreate \
    --wait --wait-timeout "$health_timeout" frontend
}

if ! docker compose "${compose_args[@]}" up \
  --remove-orphans --no-deps --no-build --pull never -d --force-recreate \
  --wait --wait-timeout "$health_timeout" frontend; then
  restore_previous || true
  exit 1
fi

if ! docker exec "$container_name" node -e '
  const origin = `http://127.0.0.1:${process.env.PORT || 4444}`;
  (async () => {
    for (const path of ["/vi", "/en"]) {
      const response = await fetch(`${origin}${path}`);
      if (!response.ok) throw new Error(`${path} returned HTTP ${response.status}`);
      console.log(`${path} HTTP ${response.status}`);
    }
  })().catch((error) => {
    console.error(error.message);
    process.exitCode = 1;
  });
'; then
  restore_previous || true
  exit 1
fi

if [[ -n "${PRODUCTION_SMOKE_URL:-}" ]]; then
  if ! command -v curl >/dev/null 2>&1; then
    printf 'PRODUCTION_SMOKE_URL is set, but curl is not installed.\n' >&2
    restore_previous || true
    exit 1
  fi
  smoke_base="${PRODUCTION_SMOKE_URL%/}"
  if ! curl --fail --silent --show-error --max-time 30 --output /dev/null "$smoke_base/vi" \
    || ! curl --fail --silent --show-error --max-time 30 --output /dev/null "$smoke_base/en"; then
    printf 'Public VI/EN smoke check failed.\n' >&2
    restore_previous || true
    exit 1
  fi
  printf 'Public VI/EN smoke check passed at %s\n' "$smoke_base"
else
  printf 'Public smoke check skipped; set PRODUCTION_SMOKE_URL to verify a reverse-proxy domain.\n'
fi

deployed_image_id="$(docker inspect --format '{{.Image}}' "$container_name")"
health_status="$(docker inspect --format '{{.State.Health.Status}}' "$container_name")"
printf 'Frontend deployed: image=%s health=%s\n' "$deployed_image_id" "$health_status"
if [[ -n "$rollback_ref" ]]; then
  printf 'Rollback image: %s\n' "$rollback_ref"
fi
