# Security Policy

## Handling API Keys Safely

- Guest mode on `https://zvukogram.com/mcp/` requires **no API key**.
- When using a personal or Pro API key from [zvukogram.com/profile](https://zvukogram.com/profile/):
  - Store it in an environment variable (`ZVUKOGRAM_API_KEY`) or a local, git-ignored config file.
  - **Never** commit API keys into public or shared Git repositories.
  - If you use the stdio bridge (`bin/zvukogram-mcp.js`), pass the key via `ZVUKOGRAM_API_KEY` rather than `--api-key` so it does not appear in process lists.
  - If a key is ever exposed, regenerate or revoke it immediately in your Zvukogram profile.

## Reporting a Vulnerability

If you discover a security issue in this repository or the `https://zvukogram.com/mcp/` endpoint, please report it privately via [https://zvukogram.com/contacts/](https://zvukogram.com/contacts/) instead of opening a public GitHub issue.
