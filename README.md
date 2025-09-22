# Micro Dashboard

A single-page micro-dashboard that loads event data and provides basic analytics with LLM prompt composition for insights.

## Features

- **Real-time Analytics**: View total events, unique users, and action breakdowns
- **Event Timeline**: See recent user interactions with timestamps
- **Page Performance**: Track impressions and clicks by page
- **LLM Integration**: Compose prompts that automatically include analytics context

## Tech Stack

- **Frontend**: React with Vite
- **Backend**: Node.js with Express
- **Database**: MongoDB
- **Styling**: Custom CSS

## Setup Instructions

### Prerequisites

- Node.js (v16 or higher)
- MongoDB (running locally on default port 27017)

### Installation

1. **Install dependencies**:
   ```bash
   npm run install:all
   ```

2. **Seed the database with sample data**:
   ```bash
   cd backend
   npm run seed
   ```

3. **Start the application**:
   ```bash
   npm run dev
   ```

This will start both the backend server (port 5001) and frontend development server (port 3002).

### Manual Setup (if needed)

**Backend setup**:
```bash
cd backend
npm install
npm run seed  # Populate MongoDB with sample data
npm run dev   # Start backend server
```

**Frontend setup**:
```bash
cd frontend
npm install
npm run dev   # Start frontend development server
```

## API Endpoints

- `GET /api/analytics/summary` - Get analytics overview
- `GET /api/analytics/events` - Get all events
- `POST /api/analytics/llm-prompt` - Generate enhanced LLM prompt with analytics context

## Sample Data

The dashboard uses the following sample event data:

```json
[
  {"ts":"2025-09-01T10:00:00Z","userId":"u1","action":"impression","meta":{"page":"home"}},
  {"ts":"2025-09-01T10:00:02Z","userId":"u1","action":"click","meta":{"target":"hero-cta"}},
  {"ts":"2025-09-01T10:01:12Z","userId":"u2","action":"impression","meta":{"page":"home"}},
  {"ts":"2025-09-01T10:01:14Z","userId":"u2","action":"scroll","meta":{"depth":"50%"}},
  {"ts":"2025-09-01T10:02:41Z","userId":"u3","action":"impression","meta":{"page":"pricing"}},
  {"ts":"2025-09-01T10:02:45Z","userId":"u3","action":"click","meta":{"target":"pricing-cta"}},
  {"ts":"2025-09-01T10:03:10Z","userId":"u1","action":"scroll","meta":{"depth":"90%"}},
  {"ts":"2025-09-01T10:04:00Z","userId":"u2","action":"click","meta":{"target":"hero-cta"}}
]
```

## LLM Prompt Feature

The LLM prompt composition feature:
- Takes your input prompt
- Automatically enriches it with current analytics context
- Provides structured data about events, users, and actions
- Returns an enhanced prompt ready for LLM analysis

Example usage:
- Input: "Summarize user engagement patterns"
- Output: Enhanced prompt with analytics data included

## Project Structure

```
├── backend/
│   ├── config/
│   │   └── database.js
│   ├── models/
│   │   └── Event.js
│   ├── routes/
│   │   └── analytics.js
│   ├── scripts/
│   │   └── seed.js
│   ├── .env
│   ├── package.json
│   └── server.js
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
└── package.json
```