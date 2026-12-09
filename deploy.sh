#!/usr/bin/env bash
# Publish the gh-pages branch after running the static site checks.
# Usage: ./deploy.sh "site: what changed"
set -euo pipefail
cd -- "$(dirname -- "$0")"

node scripts/check-site.mjs

if [ -n "$(git status --porcelain)" ]; then
  git add -A
  git commit -m "${1:-site: update Jinn landing page and legal pages}"
else
  echo "No changes to commit."
fi

git push origin gh-pages
