# 🛡️ Safeguard

Multi-modal AI assistant to detect and explain digital fraud across text, images, links and emails.

Badges: License: MIT. Status: Active.

## Summary

FraudGuard combines a TypeScript/Next.js frontend with a Python FastAPI backend to provide explainable signals for suspicious content. The project is split into two main folders:

- `frontend/` — Next.js app (React + TypeScript)
- `backend/` — FastAPI service (Python)

## What I changed

- Improved and clarified setup and run instructions in this README.

## Quickstart (recommended)

Prerequisites:

- Node.js 18+ (for frontend)
- npm (or pnpm)
- Python 3.10+ (for backend)

Steps:

1. Clone the repo

```bash
git clone https://github.com/Abdul9010150809/AI-Fraud-detect.git
cd AI-Fraud-detect
```

2. Backend: create a virtualenv and install dependencies

```bash
python -m venv .venv
source .venv/bin/activate
pip install -r backend/requirements.txt
```

Start the backend (development):

```bash
cd backend
# Uses uvicorn to run the FastAPI app
uvicorn main:app --reload --port 8000
```

3. Frontend: install and run

```bash
cd frontend
npm install
# start dev server
npm run dev
```

Note: If `next` or `npm` commands are not found, install Node.js and npm first.

## Environment variables

- Frontend: create `frontend/.env.local` and set `NEXT_PUBLIC_GEMINI_API_KEY` if using Gemini.
- Backend: add `.env` or export values used by `backend/config.py` (e.g., MongoDB URI, Redis URL).

## Development notes

- The backend compiled successfully during an automated compile check. If you want me to run the full frontend type-check and build, I can install Node.js and project dependencies in this environment (ask me to proceed).

## Troubleshooting

- `next: not found` during build: install Node.js and run `npm install` inside `frontend/`.
- Backend dependency issues: ensure the virtualenv is activated before running `pip install`.

## Contributing

Fork the repo and open a PR. For large changes, open an issue first to discuss design.

## License

MIT License.