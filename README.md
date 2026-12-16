# ReSec Demo (Node.js)

A minimal Node.js service demonstrating the **ReSec** Betterleaks GitHub Action ([`.github/workflows/resec.yml`](.github/workflows/resec.yml)).

## Setup

1. Push this repository to GitHub.
2. In `.github/workflows/resec.yml`, replace `<owner>/resec@main` with the GitHub owner/repo where your `resec` action is hosted.
3. Ensure GitHub Code Scanning is enabled on the repository (required for `upload-sarif@v3` to publish alerts to **Security > Code scanning**).

## Local Run

```bash
npm start
```

## Demo Scenarios

### 1. Clean Baseline (`main`)
- Push `main` as-is.
- The **Betterleaks Scan** job passes with zero secrets detected.

### 2. Pull Request Secret Leak
- Create a branch and hardcode a test/dummy secret (for example, a fake GitHub PAT or AWS-style key) in `src/index.js` or a config file.
- Open a Pull Request to `main`.
- ReSec fails the check, redacts the secret in logs, and uploads `betterleaks-results.sarif` to **Security > Code scanning**.

### 3. Git History Leak (`fetch-depth: 0`)
- On a feature branch, commit a dummy secret, then remove it in a second commit and open a PR.
- Because ReSec checks out full history (`fetch-depth: 0`) and runs `betterleaks git`, it still detects the secret in the earlier commit.

### 4. Active Secret Validation (`workflow_dispatch`)
- Go to **Actions > ReSec Secret Scan > Run workflow**.
- Set `validate-secrets` to `true` to enable `BETTERLEAKS_VALIDATE=true` HTTP probing.
