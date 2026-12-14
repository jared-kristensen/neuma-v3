#!/bin/bash
# Daily snapshot for neuma-v3. Commits only if something changed, then pushes to GitHub.
# Run by launchd every day at 6pm (see tools/com.neuma.daily-commit.plist).
cd "$HOME/git/neuma-v3" || exit 1
if [ -n "$(git status --porcelain)" ]; then
  git add -A
  git commit -q -m "Daily snapshot $(date '+%b %-d, %Y')"
fi
git push -q 2>/dev/null || echo "$(date): push failed, commits are saved locally" >> "$HOME/git/neuma-v3/.git/daily-commit.log"
