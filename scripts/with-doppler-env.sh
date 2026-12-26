#!/usr/bin/env bash
# Map site-prefixed Doppler Sanity secrets onto the unprefixed names the apps expect.
# Usage: with-doppler-env.sh <crypto|bitcoin> -- <command...>
set -euo pipefail

usage() {
  echo "Usage: $(basename "$0") <crypto|bitcoin> -- <command...>" >&2
  exit 1
}

if [[ $# -lt 3 ]]; then
  usage
fi

SITE="$1"
shift

if [[ "$1" != "--" ]]; then
  usage
fi
shift

if [[ $# -eq 0 ]]; then
  usage
fi

case "$SITE" in
  crypto | bitcoin) ;;
  *)
    echo "error: unknown site '$SITE' (expected crypto or bitcoin)" >&2
    exit 1
    ;;
esac

# First run: wrap under doppler so secrets are injected into the environment.
if [[ -z "${WITH_DOPPLER_ENV_SITE:-}" ]]; then
  if ! command -v doppler >/dev/null 2>&1; then
    echo "error: doppler CLI not found." >&2
    echo "Install with: brew install dopplerhq/cli/doppler" >&2
    echo "Then run: doppler login" >&2
    echo "Or copy apps/<site>/.env.example to .env.local and fill in the unprefixed Sanity vars." >&2
    exit 1
  fi

  export WITH_DOPPLER_ENV_SITE="$SITE"
  exec doppler run --project gofull --config prd -- "$0" "$SITE" -- "$@"
fi

# Second run (inside doppler): map prefixed secrets → app-facing names. Never print values.
if [[ "$SITE" == "crypto" ]]; then
  PREFIX="GOFULLCRYPTO"
else
  PREFIX="GOFULLBITCOIN"
fi

map_secret() {
  local source_name="$1"
  local target_name="$2"
  local value="${!source_name:-}"

  if [[ -z "$value" ]]; then
    echo "warning: ${source_name} is not set in Doppler (gofull/prd)" >&2
    return
  fi

  export "$target_name=$value"
}

map_secret "${PREFIX}_SANITY_PROJECT_ID" "NEXT_PUBLIC_SANITY_PROJECT_ID"
map_secret "${PREFIX}_SANITY_DATASET" "NEXT_PUBLIC_SANITY_DATASET"
map_secret "${PREFIX}_SANITY_READ_TOKEN" "SANITY_API_READ_TOKEN"
map_secret "${PREFIX}_SANITY_WRITE_TOKEN" "SANITY_API_WRITE_TOKEN"
map_secret "${PREFIX}_SANITY_REVALIDATE_SECRET" "SANITY_REVALIDATE_SECRET"

exec "$@"
