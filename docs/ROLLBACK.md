# Rollback and Recovery

## Source of truth
Git history is the primary recovery mechanism for tracked project files. Inspect the commit and diff before reverting.

## Recommended process
1. Check the current branch and working tree.
2. Identify the commit that introduced the unwanted change.
3. Inspect the affected files and confirm the intended recovery point.
4. Prefer a new revert commit so the history remains understandable.
5. Preview the homepage and affected pages after recovery.

## Reverting a commit
```bash
git log --oneline
git revert <commit-sha>
git push
```

Replace `<commit-sha>` with the actual commit to revert.

## Restoring one file
Inspect the file's history and restore the appropriate version in a new commit. Avoid force-pushing or resetting shared history unless explicitly agreed.

## Recovery checks
- Confirm `index.html` still links to `css/main.css`.
- Confirm logo, image and video paths remain valid.
- Check all page navigation destinations.
- Confirm registration saves only demo profile fields, not passwords.
- Confirm the profile page reads the local demo profile.
- Confirm dashboard timer and checklist behaviour.
- Preview desktop and mobile layouts.

Do not describe local browser data as secure server accounts or illustrative feed content as a live social platform.
