# Workspace Git & Deployment Guidelines

- **Repository**: `https://github.com/raghavbogirsn-lab/capacity-connect.git` (branch `main`, GitHub account `raghavbogirsn-lab`).
- **Auto-Push Policy**: Whenever you complete and verify code or configuration changes in this workspace:
  1. Run `npm run build` to verify there are no build errors.
  2. Never stage or commit secrets, API keys, or `.env` files.
  3. Stage and commit the changes with a clear commit message (`git add -A; git commit -m "..."`).
  4. Push to `origin main` non-interactively (`$env:GIT_TERMINAL_PROMPT='0'; $env:GCM_INTERACTIVE='never'; git push origin main`).
