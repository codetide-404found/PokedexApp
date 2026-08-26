# Pokedex App — DCIT 324 Assignment 4

A React Native (Expo) Pokedex app with reusable components, state, multi-screen
navigation, and live data from [PokeAPI](https://pokeapi.co/).

## Features implemented

- **Reusable `PokemonCard` component** (`components/PokemonCard.js`) that
  receives `name`, `image`, and `number` via props.
- **Home screen** (`screens/HomeScreen.js`) fetches a Pokemon list on mount
  with `useEffect` + `fetch`, shows a loading spinner, and shows an error
  message if the request fails.
- **Favourites**: each card has a heart icon that toggles using local state.
- **Stack navigation**: tapping a card pushes a **Details screen**
  (`screens/DetailsScreen.js`) that fetches that Pokemon's full details and
  shows its type(s), height, and weight.
- **Bottom tab navigator**: Home and About tabs (`navigation/TabNavigator.js`).
- **Drawer navigator**: wraps the tabs and adds Settings, Help and Support,
  and Logout links (`navigation/RootNavigator.js`).

## Project structure

```
PokedexApp/
├── App.js
├── app.json
├── babel.config.js
├── package.json
├── components/
│   └── PokemonCard.js
├── navigation/
│   ├── HomeStackNavigator.js
│   ├── TabNavigator.js
│   └── RootNavigator.js
├── screens/
│   ├── HomeScreen.js
│   ├── DetailsScreen.js
│   ├── AboutScreen.js
│   ├── SettingsScreen.js
│   ├── HelpScreen.js
│   └── LogoutScreen.js
└── utils/
    └── pokeapi.js
```

## Setup

1. Install [Node.js](https://nodejs.org/) and the Expo CLI is not required to
   be installed globally — `npx expo` is used below.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the project:
   ```bash
   npx expo start
   ```
4. Scan the QR code with the **Expo Go** app on your phone, or press `a` /
   `i` in the terminal to open an Android/iOS simulator.

## Submitting

Per the assignment instructions:

1. Push this project to a new GitHub repository (commit `node_modules` is
   **not** required — it's excluded via `.gitignore`).
2. On GitHub, click **Code → Download ZIP**.
3. Submit the downloaded ZIP file on Sakai under Assignment 4.

## Notes / things to check before submitting

- The card images and details-screen artwork use PokeAPI's official-artwork
  sprites, built from each Pokemon's id (see `utils/pokeapi.js`).
- The reference Figma design is at
  https://www.figma.com/community/file/1202971127473077147/pokedex-pokemon-app
  — colours and general layout follow it, but decorative illustrations were
  intentionally left out per the assignment instructions.
- Feel free to adjust the accent colour (`#EF5350`) or spacing to better
  match the Figma file before submitting.
