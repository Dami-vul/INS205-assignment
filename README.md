Grocery Shopping List App

A simple, frontend-only web app for managing a grocery shopping list. Built as part of the INS205 assignment.

## Features.

- Add items to your grocery list
- Click an item (or its stamp checkbox) to mark it as picked up
- Items are automatically tagged by category — Produce, Dairy, Bakery, Meat, or Other — based on keyword matching
- Search bar filters your list live as you type
- "Clear picked up" button removes everything already checked off in one click
- Delete individual items you no longer need

## languages used

- **HTML, CSS, JavaScript** — no frameworks, no backend, no build step
- **Google Fonts** (Fraunces, Nunito Sans, JetBrains Mono) — loaded via CDN link
- **nginx** (via Docker) — serves the static files in production
- **Docker** — containerizes the app for consistent, portable deployment

## Running Locally (without Docker)

Since this is a static site, you can just open `index.html` directly in a browser.

## Running with Docker

### 1. Build the image

```bash
docker build -t dami000/ins205-assignment:v1 .
```

### 2. Run the container

```bash
docker run -p 8080:80 dami000/ins205-assignment:v1
```

### 3. Open in your browser

Visit `http://localhost:8080`

## Pulling from Docker Hub

This image is also published publicly on Docker Hub:

```bash
docker pull dami000/ins205-assignment:v1
docker run -p 8080:80 dami000/ins205-assignment:v1
```

🔗 [Docker Hub Repository](https://hub.docker.com/r/dami000/ins205-assignment)

## How It Works

- All grocery items are stored in the browser's `localStorage` under the key `grocery-items`, so data persists across page reloads without needing a backend or database.
- The Dockerfile uses the lightweight `nginx:alpine` base image to serve the static files, keeping the final image small.

## Author

Built by [Dami-vul](https://github.com/Dami-vul) for the INS205 assignment.
