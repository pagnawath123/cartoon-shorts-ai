#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
mkdir -p vendor
if [[ ! -d vendor/cartoon-shorts-kit/.git ]]; then
  git clone https://github.com/WinkLore/cartoon-shorts-kit.git vendor/cartoon-shorts-kit
fi
cd vendor/cartoon-shorts-kit
git rev-parse HEAD
npm ci
npm run fetch-assets
npm run typecheck
npm run check
