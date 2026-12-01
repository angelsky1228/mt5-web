#!/usr/bin/env bash
# Push the current (or given) branch to BOTH GitHub remotes and verify SHA match.
# origin      → angelsky1228/mt5-web  (gh user: angelsky1228)
# rvchauhan99 → rvchauhan99/mt5-web  (gh user: rvchauhan99)
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"

BRANCH="${1:-$(git branch --show-current)}"
if [[ -z "$BRANCH" ]]; then
  echo "error: no branch specified and detached HEAD" >&2
  exit 1
fi

LOCAL_SHA="$(git rev-parse HEAD)"

push_remote() {
  local gh_user="$1" remote="$2"
  local token b64
  if ! token="$(gh auth token -u "$gh_user" 2>/dev/null)"; then
    echo "error: cannot get gh token for user '$gh_user'" >&2
    exit 1
  fi
  b64="$(printf 'x-access-token:%s' "$token" | base64 | tr -d '\n')"
  echo "==> push $remote ($gh_user) $BRANCH"
  git -c credential.helper= \
    -c "http.extraHeader=Authorization: Basic ${b64}" \
    push "$remote" "refs/heads/${BRANCH}:refs/heads/${BRANCH}"
}

push_remote angelsky1228 origin
push_remote rvchauhan99 rvchauhan99

ORIGIN_SHA="$(git ls-remote origin "refs/heads/${BRANCH}" | awk '{print $1}')"
PERSONAL_SHA="$(git ls-remote rvchauhan99 "refs/heads/${BRANCH}" | awk '{print $1}')"

echo "local:        $LOCAL_SHA"
echo "origin:       $ORIGIN_SHA"
echo "rvchauhan99:  $PERSONAL_SHA"

if [[ "$LOCAL_SHA" != "$ORIGIN_SHA" || "$LOCAL_SHA" != "$PERSONAL_SHA" ]]; then
  echo "error: remotes are NOT in sync with local HEAD" >&2
  exit 1
fi

echo "OK: both remotes synced on $BRANCH"
