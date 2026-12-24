#!/usr/bin/env bash
# Publishes a folder to the gh-pages branch, which GitHub Pages serves.
# Usage: publish-pages.sh <folder> <target>
#   <target> "." replaces the site root and keeps pr-preview/; any other
#   target (pr-preview/pr-<N>) is replaced alone. An empty <folder> ("")
#   removes <target>. Previews share the live site's pictures and sounds
#   (share-assets.mjs). Needs GITHUB_TOKEN and GITHUB_REPOSITORY.
# The deploy actions on the marketplace reject this repository's SHA-256
# commit IDs, so this pushes with git directly.
set -euo pipefail

src=${1:+$(realpath "$1")}
target=$2
share=$(realpath "$(dirname "$0")/share-assets.mjs")
work=$(mktemp -d)
cd "$work"

git init -q --object-format=sha256 -b gh-pages
git remote add origin "https://github.com/$GITHUB_REPOSITORY"
git config http.https://github.com/.extraheader \
  "AUTHORIZATION: basic $(printf 'x-access-token:%s' "$GITHUB_TOKEN" | base64 -w0)"
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'

for attempt in 1 2 3; do
  if git fetch -q --depth=1 origin gh-pages 2>/dev/null; then
    git checkout -q -B gh-pages FETCH_HEAD
  fi
  if [ "$target" = . ]; then
    find . -mindepth 1 -maxdepth 1 ! -name .git ! -name pr-preview -exec rm -rf {} +
  else
    rm -rf "$target"
  fi
  if [ -n "$src" ]; then
    mkdir -p "$target"
    cp -R "$src/." "$target/"
    # The live site changing can touch every preview; a preview, only itself.
    previews=("$target")
    if [ "$target" = . ]; then previews=(pr-preview/*/); fi
    # With no previews open, the pattern stays as it is written.
    if [ -e "${previews[0]}" ]; then
      node "$share" "/${GITHUB_REPOSITORY#*/}" "${previews[@]%/}"
    fi
  fi
  git add -A
  if git diff --cached --quiet; then
    echo "Nothing to publish."
    exit 0
  fi
  git commit -q -m "Publish ${target} from ${GITHUB_SHA:-local}"
  if git push -q origin gh-pages; then
    exit 0
  fi
  echo "Push rejected (attempt $attempt); retrying on the latest gh-pages."
  git reset -q --hard
done
exit 1
