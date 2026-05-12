# JK

Node.js demo with CI/CD and a Docker image published to GitHub Container Registry (GHCR).

![CI](https://github.com/ashutoshkr221/JK/actions/workflows/ci.yml/badge.svg)

## Run locally

```bash
npm test          # run unit tests (Node built-in test runner)
npm start         # start HTTP server on :3000
```

## Build & run with Docker

```bash
docker build -t jk .
docker run --rm -p 3000:3000 jk
# then: curl http://localhost:3000
```

## Pull the prebuilt image

```bash
docker pull ghcr.io/ashutoshkr221/jk:latest
```

## CI/CD

- **GitHub Actions** (`.github/workflows/ci.yml`) — on every push/PR runs tests; on push to `main` also builds and pushes Docker image to GHCR.
- **Jenkins** (`Jenkinsfile`) — equivalent pipeline for a self-hosted Jenkins server. Requires a `ghcr` credential (username = GitHub user, password = personal access token with `write:packages`).
