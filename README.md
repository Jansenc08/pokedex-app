# Pokedex App

A modern, responsive Pokedex application built with Next.js 13+, Material-UI, Redux Toolkit, and TypeScript.

![Next.js](https://img.shields.io/badge/Next.js-16.2.4-black?logo=next.js)
![React](https://img.shields.io/badge/React-19-blue?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)
![MUI](https://img.shields.io/badge/MUI-9-007FFF?logo=mui)
![Redux](https://img.shields.io/badge/Redux_Toolkit-2.11-purple?logo=redux)

<img width="1906" height="929" alt="image" src="https://github.com/user-attachments/assets/bca953a7-362d-4d5f-b54f-b34043071779" />


## Features

- **Browse Pokemon** - View all 1000+ Pokemon from the PokeAPI
- **Search** - Filter Pokemon by name in real-time
- **Pagination** - Navigate through Pokemon with 24 items per page
- **Responsive Design** - Works on mobile, tablet, and desktop
- **Loading States** - Skeleton loaders for smooth UX
- **Error Handling** - Graceful error states with retry capability

## Tech Stack

| Technology | Purpose |
|------------|---------|
| **Next.js 13+ (App Router)** | React framework with server components |
| **TypeScript** | Type safety and better DX |
| **Material-UI (MUI v9)** | UI component library |
| **Redux Toolkit** | State management with async thunks |
| **PokeAPI** | Pokemon data source |

## Project Structure

```
pokedex-app/
├── app/                    # Next.js App Router
│   ├── layout.tsx         # Root layout with providers
│   └── page.tsx           # Home page
├── components/
│   ├── layout/            # Layout components (Header)
│   ├── pokemon/           # Pokemon components (Card, Grid)
│   └── ui/                # Reusable UI (SearchBar, LoadingSpinner)
├── redux/
│   ├── features/          # Redux slices
│   ├── store.ts           # Store configuration
│   └── hooks.ts           # Typed hooks
├── types/                 # TypeScript interfaces
├── lib/                   # Utilities and constants
└── theme/                 # MUI theme configuration
```

## Getting Started

### Prerequisites

- Node.js 18.17 or later
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/pokedex-app.git

# Navigate to the project
cd pokedex-app

# Install dependencies
npm install

# Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the app.

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |

## Architecture Decisions

### State Management
- **Redux Toolkit** for global state (Pokemon list, loading, errors)
- **Local state** for UI-only state (search query, current page)
- Data fetched once and cached - search/pagination run client-side

### Data Flow
```
PokeAPI → fetchPokemonList (thunk) → Redux Store → Components
```

### Component Pattern
- **Container components** (page.tsx) - handle data fetching and state
- **Presentational components** (PokemonCard, PokemonGrid) - receive props, render UI

## API Reference

This app uses the [PokeAPI](https://pokeapi.co/):

- **Endpoint**: `https://pokeapi.co/api/v2/pokemon?limit=1000`
- **Pokemon Images**: GitHub sprites repository

## License

This project is open source and available under the [MIT License](LICENSE).
