# MoonRecs - Moonlight Films Refactored

This project has been refactored to use a Neo4j backend instead of Firebase.

## Prerequisites

- Node.js installed
- Neo4j Database running (Credentials are configured in `server/server.js`)

## Setup on any PC

1.  **Install Prerequisites**:
    - [Node.js](https://nodejs.org/) (LTS version recommended).

2.  **Install Dependencies**:
    Open a terminal in the project folder and run:
    ```bash
    npm install --legacy-peer-deps
    ```

3.  **Configure Environment**:
    - Copy `.env.example` to a new file named `.env`.
    - (Optional) Update `.env` with your own credentials if needed.

4.  **Run the App**:
    - Double-click `run-dev.bat` (Windows).
    - OR run manually:
      ```bash
      # Terminal 1 (Backend)
      node server/server.js
      
      # Terminal 2 (Frontend)
      npm start
      ```
    - App opens at `http://localhost:3000`.

## Features

- **Authentication**: Custom JWT-based auth with Neo4j.
- **Movies & TV**: Browse trending, popular, and top-rated content.
- **Recommendations**: Personalized recommendations based on your ratings and liked genres.
- **Search**: Search for movies by title.
- **Profile**: View your user profile.
- **History & Bookmarks**: Track what you've watched and saved.

## Notes

- Firebase integration has been removed/stubbed.
- Comments functionality is currently disabled.
"# MoonRecs" 
