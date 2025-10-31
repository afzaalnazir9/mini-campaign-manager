# Campaign Manager

Manage campaigns and track stats

## What it does

- Create, view, update, and delete campaigns
- Track impressions, clicks, and CTR for each campaign
- Toggle campaign status (active/paused)
- Backend MVC architecture with Sequelize ORM

## Tech Stack

**Backend:**
- Node.js + Express
- PostgreSQL with Sequelize
- MVC pattern

**Frontend:**
- React Vite
- Tailwind CSS

## Setup

### Quick Start

1. Install dependencies
```bash
npm install
cd server && npm install
cd ../client && npm install
```

2. Setup database
Create PostgreSQL database and update `server/.env`, follow env.example file format

3. ### Run the app
```bash
From root directory runs both client and server

npm run dev

Or run separately:
npm run server  # Backend :3001
npm run client  # Frontend :3000

The app will automatically create tables when we start the server