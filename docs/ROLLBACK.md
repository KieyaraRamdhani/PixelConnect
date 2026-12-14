# Rollback and Recovery

## Source of truth
Git history is the primary recovery mechanism for tracked project files. Review the commit and diff before reverting any change.

## Recommended safe process
1. Check the current branch and working tree.
2. Identify the commit that introduced the unwanted change.
3. Inspect the affected files and confirm the intended recovery point.
4. Prefer a new revert commit so the history remains understandable.
5. Test the homepage after the rollback.

## Reverting a commit
For a commit that should be undone, use Git's revert operation rather than rewriting shared branch history:

```bash
git log --oneline
git revert <commit-sha>
git push
```

Replace `<commit-sha>` with the actual commit to revert.

## Restoring one file
If only one file needs restoration, inspect the file's history and restore the appropriate version in a new commit. Avoid force-pushing or resetting a shared branch unless the team has explicitly agreed.

## Recovery checks
- Confirm `index.html` still links to `css/main.css`.
- Confirm the logo and video asset paths remain valid.
- Confirm the Learn More and Sign Up destinations are intentional.
- Preview the site at desktop and mobile widths.
