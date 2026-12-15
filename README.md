# Kritiq - AI Code Reviewer

Paste your code, get a senior-level review in seconds. Powered by OpenRouter.

## Features

- Finds bugs, security issues, and performance problems
- Suggests fixed code, not just comments
- Gives severity: Critical, Warning, Suggestion
- Supports JavaScript, Python, Java, C++, and more
- Switch AI models via OpenRouter

## Tech Stack

- **Frontend:** Next.js
- **Backend:** Node.js + Express
- **AI:** OpenRouter API

## Project Structure

```
Kritiq/
├── client/  -> Frontend
├── server/  -> Backend
└── README.md
```

## Run Locally

### 1. Backend

```bash
cd server
npm install
```

Create `server/.env`:

```
PORT=5000
OPENROUTER_API_KEY=your_key_here
CLIENT_URL=http://localhost:5173
```

```bash
npm run dev
```

### 2. Frontend

```bash
cd client
npm install
```

Create `client/.env`:

```bash
npm run dev
```

Open http://localhost:5173

## Deployment

It's under devellopment.

## Get OpenRouter Key

Get a free key from https://openrouter.ai/keys

## License

MIT
