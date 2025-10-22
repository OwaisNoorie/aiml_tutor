# AIML Tutor Starter

A minimal monorepo to build a chat-first "AIML teacher" app (Duolingo-style lessons + coding auto-grader + RAG notes).

## What’s inside
- **apps/web** – Next.js + Tailwind UI, chat UI, lesson viewer, and API routes.
- **services/grader** – FastAPI code auto-grader (pytest-based).
- **services/rag** – FastAPI mini RAG (serves lesson content and naive search over markdown).
- **db** – Postgres schema (with pgvector) for users, lessons, exercises, submissions.
- **packages/shared** – Reusable prompt templates.

## Quick start (local, without Docker)
1) Start **grader**:
```bash
cd services/grader
python -m venv .venv && . .venv/bin/activate  # Windows: .venv\Scripts\activate
pip install -r requirements.txt
uvicorn app:app --reload --port 8001
```
2) Start **rag**:
```bash
cd services/rag
python -m venv .venv && . .venv/bin/activate
pip install -r requirements.txt
uvicorn main:app --reload --port 8002
```
3) Start **web**:
```bash
cd apps/web
npm install
npm run dev  # http://localhost:3000
```

Create a `.env.local` in `apps/web`:
```
RAG_URL=http://localhost:8002
GRADER_URL=http://localhost:8001
```

## With Docker (optional, includes Postgres + pgvector)
```bash
docker compose up -d
# web: http://localhost:3000, grader:8001, rag:8002, db:5432
```
Create `.env.local` in `apps/web` same as above (the compose already wires services).

## Roadmap
- Plug a real LLM (OpenAI / vLLM) in `apps/web/app/api/chat/route.ts`.
- Replace naive RAG with embeddings + pgvector (see `services/rag/build_index.py`).
