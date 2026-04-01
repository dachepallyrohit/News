
# Project name

NewsApp

# Description

NewsApp is a simple, fast news reader built for people who just want to open the app and start reading.
You can browse headlines by category, keep scrolling without interruptions, and get short AI summaries when you want the quick version.
It uses a React frontend with a lightweight Express backend for summary generation.

# Features

- Clean category browsing (business, entertainment, health, science, sports, technology)
- Infinite scroll so reading feels continuous and smooth
- Top loading bar so users can see when new content is coming in
- AI-powered article summaries using `/api/summarize`
- Basic rate limiting on the summary API for safer usage

# Tech stack

- Frontend: React, React Router, React Infinite Scroll Component
- Backend: Node.js, Express
- AI integration: OpenAI Node SDK
- Other tools: dotenv, cors, express-rate-limit

# How to run

1. Install dependencies:

```bash
npm install
```

2. Create a `.env` file in the project root and add your keys:

```env
NEWS_API_KEY=your_newsapi_key_here
OPENAI_API_KEY=your_openai_api_key_here
AI_SERVER_PORT=5000
OPENAI_MODEL=gpt-4o-mini
```

3. Start frontend and backend together:

```bash
npm run dev
```

4. Open the app in your browser:

`http://localhost:3000`

