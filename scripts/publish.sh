#!/usr/bin/env bash
# Publish posts written in src/content/blog (e.g. from Obsidian).
# Commits the posts on a branch, opens a PR, and squash-merges it.
# Usage: scripts/publish.sh ["optional commit message"]
set -euo pipefail
cd "$(dirname "$0")/.."

msg="${1:-Publish post}"

git checkout -q main
git pull -q --ff-only origin main
git add src/content/blog
if git diff --cached --quiet; then
  echo "Nothing to publish — src/content/blog has no changes."
  exit 0
fi

branch="publish-$(date +%Y%m%d-%H%M%S)"
git checkout -q -b "$branch"
git commit -q -m "$msg"
git push -q -u origin "$branch"
gh pr create --title "$msg" --body "Published from Obsidian via scripts/publish.sh" >/dev/null
gh pr merge --squash --delete-branch >/dev/null 2>&1 || gh pr merge --squash --delete-branch
git checkout -q main
git pull -q --ff-only origin main
echo "Published: $msg"
