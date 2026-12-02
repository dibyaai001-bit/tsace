#!/bin/bash
# Git pre-push hook: notifies your n8n workflow on every `git push`
# Install in any repo: cp git-push-notify-hook.sh /path/to/repo/.git/hooks/pre-push && chmod +x /path/to/repo/.git/hooks/pre-push

WEBHOOK_URL="${N8N_GIT_WEBHOOK_URL:-http://localhost:5678/webhook/git-push-notify}"
TEAM_EMAILS="${N8N_TEAM_EMAILS:-dibyaai001@gmail.com}"

REPO_NAME=$(basename "$(git rev-parse --show-toplevel 2>/dev/null || pwd)")
BRANCH=$(git rev-parse --abbrev-ref HEAD 2>/dev/null || echo "main")
AUTHOR=$(git config user.name || echo "Developer")

# Read commits being pushed (fallback to last 3 commits if no upstream yet)
if git rev-parse --abbrev-ref --symbolic-full-name @{u} >/dev/null 2>&1; then
  COMMITS=$(git log @{u}..HEAD --pretty=format:"- %s (%h)" -n 10)
  FILES=$(git diff --name-only @{u}..HEAD | head -n 20 | tr '\n' ', ')
else
  COMMITS=$(git log -n 3 --pretty=format:"- %s (%h)")
  FILES=$(git diff-tree --no-commit-id --name-only -r HEAD | head -n 20 | tr '\n' ', ')
fi

[ -z "$COMMITS" ] && exit 0

PAYLOAD=$(python3 -c '
import json, sys
print(json.dumps({
    "repo": sys.argv[1],
    "branch": sys.argv[2],
    "author": sys.argv[3],
    "commits": sys.argv[4],
    "files": sys.argv[5],
    "teamEmails": sys.argv[6]
}))
' "$REPO_NAME" "$BRANCH" "$AUTHOR" "$COMMITS" "$FILES" "$TEAM_EMAILS")

# Fire-and-forget so git push never blocks if n8n is stopped
curl -s -m 3 -X POST "$WEBHOOK_URL" \
  -H "Content-Type: application/json" \
  -d "$PAYLOAD" >/dev/null 2>&1 || true

exit 0

