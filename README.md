# Cloud Native 101

This is the course repository for Bitovi's [Cloud Native 101](https://www.bitovi.com/academy/cloud-native-101) training.

It holds a small web API, written in TypeScript with Express, and the Postgres database it uses. The API works, but it's written the way a lot of services start out: to run on one developer's machine. Over the course, you'll make it cloud native using Docker, Docker Compose, and GitHub.

## Getting started

Don't clone or fork this repository. Follow [Course Setup](https://www.bitovi.com/academy/cloud-native-101/setup) to:

1. Click **Use this template** to create your own copy of it
2. Open your copy in a GitHub Codespace
3. Start the API and its database with `docker compose up --build`

## What's in it

| Path | What it is |
| --- | --- |
| `src/` | The API's TypeScript source |
| `Dockerfile` | Builds the API's image |
| `compose.yaml` | Starts the API and Postgres together |
| `.devcontainer/` | The Codespace's configuration, with Docker, Node.js, and the GitHub CLI |

The API answers on port `3000`:

| Route | What it does |
| --- | --- |
| `GET /health` | Reports whether the API is running |
| `GET /notes`, `POST /notes` | Lists notes, or stores one from a JSON body like `{"text":"hello"}` |
| `POST /uploads`, `GET /uploads/:id` | Stores the request body as a file and returns its ID, or returns a stored file |

## Found a problem?

If you find a bug in the training or have a suggestion, [create an issue](https://github.com/bitovi/cloud-native-101/issues) or email `contact@bitovi.com`.
