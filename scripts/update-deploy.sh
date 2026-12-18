#!/usr/bin/env bash
set -euo pipefail

cd -- "$(dirname -- "${BASH_SOURCE[0]}")/.."

url=https://raw.githubusercontent.com/comraide/comraide/master/scripts/deploy.sh
temporary=$(mktemp)
trap 'rm -f "$temporary"' EXIT

curl -fsSL "$url" -o "$temporary"
install -m 755 "$temporary" public/deploy.sh
printf 'Updated public/deploy.sh from %s\n' "$url"
