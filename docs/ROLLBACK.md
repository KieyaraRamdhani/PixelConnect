# Rollback and Recovery

I use Git history as the main way to recover project files if a change causes a problem. Before reverting anything, I check what changed and which version I actually want to restore.

## Recommended process
1. Check the current branch and working tree.
2. Find the commit that introduced the unwanted change.
3. Read the commit details and inspect the affected files.
4. Confirm the version that should be restored.
5. Prefer a new revert commit so the project history stays clear.
6. Open the affected pages and check the result after the rollback.

## Reverting a commit
```bash
git log --oneline
git revert <commit-sha>
git push
```

I replace `<commit-sha>` with the actual commit I want to revert.

## Restoring one file
I check that file's history, restore the correct version and commit the restoration as a new change. I avoid force-pushing or resetting shared history unless there is a clear reason and it has been agreed.

## Checks after recovery
- Confirm that `index.html` still loads the main stylesheet and scripts.
- Check that the logo, images and videos still load.
- Test navigation between the pages.
- Confirm that registration saves profile fields only, not passwords.
- Check that the Profile page reads the local demo profile.
- Check the Dashboard timer and checklist.
- Check Feed posting, search, filters, sorting, reactions and comments.
- Preview desktop and mobile layouts.

I also make sure the documentation still describes the code after the rollback. Local browser data should never be described as secure server accounts, and the local Feed should not be described as a shared social platform.
