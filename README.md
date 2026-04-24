# Experiment 5 - React Router + Redux Toolkit + useContext + useMemo

This project extends Experiment 4 and replaces reducer-based local state with Redux Toolkit while keeping Context API for global app concerns (theme/user).

## Live Deployment Naming Format

When deploying (for example on Vercel), use this exact format from the guide:

uid-experiment-part-name.vercel.app

Example:

23bcs123-exp5-rishi.vercel.app

## Tech Stack

- React (Vite)
- React Router (`react-router-dom`)
- Redux Toolkit (`@reduxjs/toolkit`)
- React Redux (`react-redux`)
- Context API (`useContext`)
- Memoized analytics (`useMemo`)
- Bootstrap (grid/layout)
- Material UI (AppBar, Buttons, Cards, Typography)

## Project Structure

src/
├── components/
│   ├── Navbar.jsx
│   ├── Footer.jsx
│   ├── HeroSection.jsx
│   ├── CardComponent.jsx
│   ├── ThemeToggle.jsx
│   └── FilterBar.jsx
├── context/
│   └── AppContext.jsx
├── redux/
│   ├── store.js
│   └── slices/
│       └── appSlice.js
├── pages/
│   ├── Home.jsx
│   ├── Pricing.jsx
│   ├── Analytics.jsx
│   └── Reports.jsx
├── App.jsx
├── main.jsx
└── index.css

## Routes

- `/` -> Home page
- `/pricing` -> Pricing page
- `/analytics` -> Analytics page
- `/reports` -> Reports page (NEW in Experiment 5)

## Experiment 5 Feature Mapping

- `useContext`: global theme + user profile in `AppContext`
	- used in `Navbar`, `Home`, `ThemeToggle`, and `Reports`
- Redux Toolkit: favorites state management
	- store configured in `redux/store.js`
	- slice in `redux/slices/appSlice.js`
	- actions: `addFavorite`, `removeFavorite`, `clearFavorites`
- Redux in UI:
	- `CardComponent` dispatches favorites actions and reads selector
	- `Analytics` and `Reports` use `useSelector` + `useDispatch`
- `useMemo`:
	- Analytics page memoizes filtered modules and summary stats
	- Reports page memoizes selected modules and grouped report summary
- New page:
	- `Reports` page demonstrates Context + Redux Toolkit + `useMemo`

## Setup

1. Install dependencies:

npm install

2. Run development server:

npm run dev

3. Build production bundle:

npm run build

## Screenshots

Place 2-3 screenshots in `screenshots/` before final submission.

## Notes

- Navbar uses route navigation for four pages.
- This update is an extension of Experiment 4 with Redux Toolkit replacing `useReducer` for app state transitions.
- `node_modules` is ignored by `.gitignore`.
