# Hailerz Admin Dashboard UI

A beginner-friendly React recreation of the Hailerz admin dashboard screenshot. This is a static UI exercise using sample data only.

## Technologies
- React: reusable interface components
- Vite: local development server and build tool
- CSS: layout, colours, spacing and responsive design

No database, backend, login system or real admin actions are included.

## Run locally
Open this folder in VS Code, then run:

```bash
npm install
npm run dev
```

Open the localhost URL printed in the terminal (usually http://localhost:5173).

To create a production build, run `npm run build`.

## Main files
- `index.html`: contains the root element where React is displayed.
- `src/main.jsx`: starts React and loads the app.
- `src/App.jsx`: contains the dashboard sections and sample data.
- `src/styles.css`: controls the visual design and responsive layout.

## Concepts to explain during marking
- **Components:** smaller reusable parts of the page.
- **Props:** information passed from a parent component to a child component.
- **State:** `useState` remembers whether the mobile sidebar is open.
- **map():** loops through arrays to display navigation items and dashboard cards.
- **CSS Grid and Flexbox:** arrange the page sections.
- **Media queries:** adjust the layout for smaller screens.

## Troubleshooting a blank page
1. Make sure the terminal is in the folder that contains this package.json.
2. Run `npm install` after downloading or cloning the project.
3. Start the app using `npm run dev`; do not open index.html directly.
4. If the page remains blank, check the terminal and browser Console for the first red error.
