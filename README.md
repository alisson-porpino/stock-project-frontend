# Stock Control — Frontend

Manufacturing stock control interface built with **React 19**, **Redux Toolkit**, and **Vite**.

> Technical test — Junior Full Stack Developer position at Projedata.

## Features

- **Products Management**: Create, edit, and delete manufactured products
- **Raw Materials Management**: Track stock quantities with visual status indicators
- **Product-Material Associations**: Define material composition for each product
- **Production Suggestions**: Visual display of the greedy algorithm results with revenue calculations
- **Responsive Design**: Works on desktop and mobile
- **Dark Theme**: Professional industrial-style interface

## Tech Stack

| Layer            | Technology           |
|-----------------|----------------------|
| UI Library      | React 19             |
| State Management| Redux Toolkit        |
| Routing         | React Router DOM 7   |
| HTTP Client     | Axios                |
| Build Tool      | Vite 7               |
| Styling         | CSS (custom design)  |
| Web Server      | Caddy 2              |
| Container       | Docker               |

## Architecture

```
React Components (UI / Pages)
       ↓ dispatch()
Redux Store (Slices + Async Thunks)
       ↓ API calls
Axios Service Layer
       ↓ HTTP
Quarkus Backend (localhost:8080)
```

## Pages

| Route                | Page           | Description                   |
|---------------------|----------------|-------------------------------|
| `/products`         | Products       | CRUD table for products       |
| `/products/:id`     | ProductDetails | Manage material associations  |
| `/raw-materials`    | RawMaterials   | CRUD table with stock status  |
| `/suggestions`      | Suggestions    | Production algorithm results  |

## Quick Start

### Prerequisites
- Node.js 22+ (recommended: install via [nvm](https://github.com/nvm-sh/nvm))
- Backend API running on port 8080

### Development

```bash
# Install dependencies
npm install

# Start dev server (hot reload)
npm run dev

# Access: http://localhost:5173
```

### Docker

```bash
# Build and run with Caddy
docker build -t stock-frontend .
docker run -p 3000:80 stock-frontend

# Access: http://localhost:3000
```

## Project Structure

```
src/
├── main.jsx                 # Entry point (Redux Provider)
├── App.jsx                  # Route definitions
├── index.css                # Global styles (CSS variables)
├── components/
│   └── Layout.jsx           # Sidebar navigation shell
├── pages/
│   ├── Products.jsx         # Product CRUD
│   ├── RawMaterials.jsx     # Raw material CRUD + stock badges
│   ├── ProductDetails.jsx   # Material associations per product
│   └── Suggestions.jsx      # Production suggestion display
├── store/
│   ├── index.js             # Redux store configuration
│   ├── productSlice.js      # Product state + async thunks
│   ├── rawMaterialSlice.js  # Raw material state + async thunks
│   ├── productMaterialSlice.js # Association state + async thunks
│   └── suggestionSlice.js   # Suggestion state + async thunks
└── services/
    └── api.js               # Axios HTTP client (configurable base URL)
```

## Environment Variables

| Variable       | Default                     | Description          |
|---------------|-----------------------------|----------------------|
| `VITE_API_URL`| `http://localhost:8080/api` | Backend API base URL |

Set at build time for Docker:
```bash
docker build --build-arg VITE_API_URL=http://my-api.com/api -t stock-frontend .
```

## Related

- **Backend**: [stock-project-backend](https://github.com/alisson-porpino/stock-project-backend) — Java/Quarkus REST API
