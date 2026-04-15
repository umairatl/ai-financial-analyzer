# FinTrack AI

An AI-powered personal finance analyzer that lets you explore and understand your spending habits through natural language conversation.

## Features

- **Transaction List** — view all transactions with category tags and amounts
- **Chart Breakdown** — pie chart visualization of spending by category with summary stats
- **AI Chatbot** — ask questions about your finances in plain English, powered by Claude (Anthropic)
- Fully responsive — works on mobile and desktop

## Tech Stack

- [Next.js 16](https://nextjs.org) — React framework with App Router
- [TypeScript](https://www.typescriptlang.org) — type safety
- [Tailwind CSS](https://tailwindcss.com) — styling
- [Anthropic Claude API](https://www.anthropic.com) — AI chatbot (claude-haiku)
- [Recharts](https://recharts.org) — chart visualization
- [MUI](https://mui.com) — tab navigation

## Getting Started

### 1. Clone the repo

```bash
git clone https://github.com/umairatl/ai-financial-analyzer.git
cd ai-financial-analyzer
```

### 2. Install dependencies

```bash
npm install
```

### 3. Set up environment variables

Create a `.env.local` file in the root directory:

```
ANTHROPIC_API_KEY=your-api-key-here
```

You'll need your own API key from [console.anthropic.com](https://console.anthropic.com).

- Sign up for a free account
- Go to **API Keys** → **Create Key**
- New accounts get $5 free credits — more than enough to test this project
- The key is only used server-side and never exposed to the browser

### 4. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
app/
├── api/chat/         # Server-side API route — calls Claude API
├── dashboard/        # UI components (Header, Chatbot, Charts, etc.)
├── data/             # Demo transaction data & category config
├── type/             # TypeScript types
└── utils/            # Data utility functions
```

## Roadmap

- [ ] **File upload** — drop an Excel/CSV bank statement and have it parsed automatically, replacing the demo data with real transactions
- [ ] Multi-month comparison view
- [ ] Export spending report as PDF

## Notes

- This is a demo project using hardcoded dummy data
- The AI chatbot has a 5-question limit per session
- **Live demo** — the hosted version works out of the box, API key is configured on the server
- **Running locally** — you need your own API key in `.env.local` (see setup steps above)
- API calls are server-side only — the key is never exposed to the browser

## License

MIT
