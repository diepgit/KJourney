# Korean Learning PWA

A Progressive Web App (PWA) designed to help you learn Korean through AI-powered role-playing conversations set in Korea, starting with Seoul as the first destination.

## Features

- **Home Page**: Displays your day streak, number of stamps collected, and conversations completed. Also shows your daily challenge and stamp collection overview.
- **Map Page**: Interactive Leaflet map centered on Seoul with 10 pins representing different conversation challenges (Cafe, Bakery, Subway Station, Palace, Shopping Mall, Traditional Market, Restaurant, Bookstore, Post Office, Train Station). Start conversations by clicking pins.
- **Profile Page**: Shows your username, full stamp collection, and a leaderboard with 5 dummy users. Tracks your current city progression through Korean destinations.
- **AI Conversations**: Practice Korean conversational skills with an AI tutor role-playing various scenarios.
- **Gamification**: Earn stamps for each completed conversation challenge.
- **PWA Support**: Installable on desktop and mobile with offline support via service worker.
- **Responsive and Accessible**: Designed to work well on all screen sizes with ARIA attributes and keyboard navigation support.

## Prerequisites

- **Node.js** (version 18 or above recommended)
- **npm** (comes with Node.js)
- Optional: yarn if preferred

## Installation

1. Clone the repository or download the source code.

2. Navigate to the project directory:

    cd korean-learning-pwa

3. Install dependencies:

    npm install

4. Copy `.env.example` to `.env` and fill in your AI API credentials if you want to connect to a real AI backend:

    cp .env.example .env

    - `REACT_APP_AI_API_URL` : URL of your AI conversation API endpoint
    - `REACT_APP_AI_API_KEY` : API key for authentication

    *Note:* The current version uses a simulated AI conversation backend. To integrate a real API, update `ConversationModal.jsx` accordingly.

## Running the Application Locally

To start the app in development mode:

    npm start

This will open the app in your default browser at [http://localhost:3000](http://localhost:3000).

## Building for Production

To build the app for production deployment:

    npm run build

The optimized build files will be in the `build` directory.

You can serve the production build locally with:

    npm run serve

This runs a static HTTP server serving the production build at [http://localhost:5000](http://localhost:5000).

## Configuration

- Environment variables for API URL and key are managed via `.env` files.
- User data (username, stamps, streak, conversations) is persisted in browser `localStorage`.
- Map pins are randomly placed within Seoul city bounds on each app load.

## Usage Examples

- Navigate using the bottom horizontal menu bar to switch between Home, Map, and Profile pages.
- On the Map page, click on any pin to open a popup and start a conversation challenge.
- Practice conversations with the AI tutor using simple Korean and English translations.
- Complete challenges to collect stamps and increase your day streak.
- View your progress and compare with dummy users on the Profile page.

## Troubleshooting

- **Map not showing or markers misplaced**: Ensure you have an active internet connection for OpenStreetMap tiles.
- **Conversations not loading**: The AI conversation is currently simulated. If integrating your own AI API, ensure `REACT_APP_AI_API_URL` and `REACT_APP_AI_API_KEY` are set correctly.
- **Service Worker issues**: To reset the service worker cache, clear site data from browser developer tools.
- **App not installing as PWA**: Ensure you serve the app over HTTPS or localhost and meet PWA installability criteria.

## Project Structure

