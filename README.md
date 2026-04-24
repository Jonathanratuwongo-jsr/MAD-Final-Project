# ZeroBite – Every Bite Matters

Expo React Native app connected to Convex backend.

## Features

- Login and register with user type selection
- Role-based redirect after login
- Individual users see only discounted food
- Organizations see discounted food and FREE FOOD
- FREE FOOD claim flow with 2 claims per day limit
- Admin mobile panel to add/delete foods
- Map screen with location and food markers

## Setup

1. Install dependencies
2. Set your Convex URL in `.env`
3. Run Convex backend
4. Start Expo

## Environment

Copy `.env.example` to `.env` and set:

- `EXPO_PUBLIC_CONVEX_URL`

## Backend commands

- `npm run convex`

## Mobile commands

- `npm start`

## Notes

- Passwords are hashed in Convex using bcryptjs.
- The backend enforces role filtering and claim limits.
