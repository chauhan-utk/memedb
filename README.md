# MemeDB - Semantic Image Search for Screenshots and Memes

A local-first semantic image search application running on Azure Linux VM. Search your screenshots and memes by meaning, not just filename.

## Features

- **Semantic Search**: Search images by meaning using CLIP embeddings
- **Lightweight**: Runs efficiently on modest VM hardware
- **Private**: Access via Tailscale VPN, no public exposure
- **Chic UI**: Grid gallery with search interface
- **Mobile-Ready**: Progressive Web App, works on any phone browser

## Source

- **Backend**: FastAPI service (`backend/`) - image processing, embeddings, search
- **Frontend**: React PWA (`frontend/`) - web interface
- **Data**: `images/` - your screenshots and memes folder

## Services

- **CouchDB** (internal): Metadata storage for images
- **Qdrant** (internal): Vector database for semantic search
- **FastAPI Backend** (exposed via Caddy): API endpoints
- **React Frontend** (exposed via Caddy): Web UI

## Setup

```bash
# Place password in secrets file
echo "your-secure-password" > secrets/couchdb_password.txt

# Build and start
cd /home/utkrsh/projects/memedb
docker compose up -d --build

# Verify services
docker compose ps
docker compose logs -f backend
```

## Usage

```bash
# From Tailscale client, visit
https://localhost/memedb/

# Or direct IP
https://100.x.x.x/memedb/
```

## Adding Images

```bash
# Copy images to the images folder
cp ~/Pictures/*.jpg images/
cp ~/Desktop/screenshots/*.png images/

# Service auto-detects and processes new images
# Check logs: docker compose logs -f backend
```

## Configuration

- **.env**: Default config (checked in)
- **.env.local**: Secrets and overrides (gitignored)
- **docker-compose.yml**: Service definitions
- **config/docker.ini**: CouchDB settings

## Architecture

```
┌─ Browser (Tailscale VPN) ─┐
│                           │
│    Caddy (443)            │
│    └─ /memedb/* ──────┐   │
│                       │   │
└───────────────────────┼───┘
                        │
         ┌──────────────┴──────────────┐
         │                             │
    FastAPI Backend             React Frontend
    (port 8000)                  (port 80)
         │
    ┌────┴──────┬──────────┐
    │            │          │
CouchDB       Qdrant     Images
(5984)        (6333)     (/images)
```

## API Endpoints

- `GET /health` - Health check
- `POST /api/ingest` - Trigger image folder scan
- `GET /api/images` - List all images with pagination
- `POST /api/search` - Semantic text search
  - Body: `{"query": "funny cat meme"}`
  - Returns: matching images with scores

## Notes

- Images are only read from `/images` folder, no modification
- CouchDB and Qdrant are isolated on internal network
- Only backend and frontend exposed on shared network
- All communication with CouchDB/Qdrant is internal (Docker)
- Auto-scaling possible by increasing resource limits in compose file
