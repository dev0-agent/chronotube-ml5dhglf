# ChronoTube

> Turn passive watching into active learning.

ChronoTube is a personal knowledge base for YouTube content. It allows you to save videos, create timestamped bookmarks, and annotate specific moments in podcasts, lectures, and tutorials. It transforms a YouTube video from a fleeting stream into a structured document.

## Tech Stack

- **Framework:** TanStack Start (React SSR)
- **Database:** SQLite with Drizzle ORM
- **Styling:** Tailwind CSS
- **API:** YouTube IFrame API

## Features

- **Video Library:** Save and organize YouTube videos.
- **Smart Bookmarking:** Capture the exact moment in a video with a single click.
- **Annotations:** Add notes and thoughts to specific timestamps.
- **Instant Seek:** Click any note to jump the video player to that context.
- **Persisted Data:** All data is saved locally to a SQLite database.

## Getting Started

1. **Clone the repository**
   ```bash
   git clone <repo-url>
   cd chronotube
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Setup Database**
   ```bash
   npm run db:push
   ```

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. Open `http://localhost:3000` in your browser.

## Documentation

- [Task List](./TASKLIST.md) - Progress tracking
- [Learnings](./LEARNINGS.md) - Dev log and architectural decisions
- [Rules](./.dev0/RULES.md) - AI coding guidelines