# Hailerz Admin Dashboard UI

A beginner-friendly React recreation of the Hailerz admin dashboard reference screenshot. This project focuses on the visual layout only. It uses static sample data and does not include a backend, database, authentication, or real admin actions.

## Technologies

- React — builds the page from reusable components.
- Vite — runs the development server and builds the project.
- CSS — controls layout, colours, spacing, and responsive behaviour.
- Lucide React — provides the dashboard icons.

## Run the project

You need Node.js and npm installed.

```bash
npm install
npm run dev
```

Open the local URL printed in your terminal (usually `http://localhost:5173`).

To make a production build:

```bash
npm run build
```

## Project structure

```text
hailerz-admin-dashboard-ui/
├── index.html
├── package.json
├── README.md
└── src/
    ├── App.jsx
    ├── main.jsx
    ├── styles.css
    ├── data/
    │   └── dashboardData.js
    └── components/
        ├── AttentionCard.jsx
        ├── Logo.jsx
        ├── Sidebar.jsx
        ├── StatCard.jsx
        ├── Topbar.jsx
        └── WelcomeCard.jsx
```

## How the code works (simple explanation)

1. `main.jsx` starts React and loads the main `App` component.
2. `App.jsx` arranges the sidebar, top bar, welcome panel, attention panel, statistic cards, and footer.
3. Each file in `components/` is one part of the dashboard. This makes the code easier to read and change.
4. `dashboardData.js` stores the menu labels, attention messages, and sample statistic values. The components display that data using `.map()`.
5. `styles.css` contains the visual design and mobile layout rules.

## Useful concepts to explain during marking

- **Component:** a reusable piece of the interface, such as `Sidebar` or `StatCard`.
- **Props:** information passed from a parent component to a child. For example, `App` passes a `stat` object to `StatCard`.
- **State:** `App` uses `useState` to remember whether the mobile sidebar is open.
- **Mapping data:** `.map()` repeats a component for each item in an array, such as each statistic card.
- **Responsive design:** CSS media queries adjust the layout for smaller screens.

## Scope

This is a static UI replica. Navigation and dashboard actions are visual placeholders, not connected to real services.
