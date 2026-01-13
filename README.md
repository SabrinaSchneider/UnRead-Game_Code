# UnRead-Game_Code

## Requirements
- Node.js 20.19.2
- npm 10.8.2
- PostgreSQL  13.23 
- PM2 6.0.8

## Installation
In server and client:
```bash
npm install 
```
Client build:
```bash
cd client
npm run build
```
Start Server:
```bash
pm2 start server/server.js
```

For local server:
```bash
npm run
```

## Changes
- .env.example needs to be replaced with .env
-  Localhost needs to be replaced (in client/src/utils) - e.g. http://localhost:Port/api/game
-  GameApi needs to be replaced with URL (in client/src/utils) - e.g. http://your-server-domain/api/game


## Databases
Three databases are required (PostgreSQL was used):
- states containing all states and their content
- users to save user data
- decisions to save the in-game decisions

### States
```sql 
CREATE TABLE IF NOT EXISTS states (
    id SERIAL PRIMARY KEY,
    state_id INT UNIQUE NOT NULL,
    state_name TEXT NOT NULL,
    focus_type TEXT NOT NULL,
    priming BOOLEAN  DEFAULT FALSE,
    chat_content JSONB, 
    call_content JSONB, 
    activecall_content JSONB,
    calendar_content JSONB,
    news_content JSONB,
    settings_content JSONB,
    petition_content JSONB,
    socialmedia_content JSONB,
    email_content JSONB
);
```
### User
```sql 
CREATE TABLE IF NOT EXISTS users (
    user_id TEXT PRIMARY KEY UNIQUE NOT NULL,
    priming_category TEXT NOT NULL,
    gender TEXT NOT NULL,
    age TEXT NOT NULL,
    location TEXT,
    education_level TEXT,
    occupation TEXT,
    play_time INTEGER,
    play_time_min INTEGER,
    play_time_sec INTEGER
);
```
### Decision
```sql 
CREATE TABLE IF NOT EXISTS decisions (
    id SERIAL PRIMARY KEY,          -- Eindeutige ID für jede Entscheidung
    user_id TEXT REFERENCES users(user_id),  -- Verknüpfung zur User-Tabelle
    state_id INT REFERENCES states(state_id), -- Verknüpfung zur States-Tabelle
    option_id INT NOT NULL,         -- ID der getroffenen Entscheidung (z.B. 1 für die erste Option, 2 für die zweite)
    decision_name TEXT
);
```

### Notes
Images and audio are not included.
