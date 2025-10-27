## Apple Full Stack Web Site

This repository contains a full-stack sample project based on the Apple.com experience. The project consists of a Fastify-based Node.js API server (with MongoDB/Mongoose for product data), a `public` folder for static SVG assets, and a Vite + React client application. This project does not include user registration/authentication.

### Demo Link

[![Apple Website Demo](./assets/apple-sc.png)](https://apple-web-siteui.vercel.app)

**Live Demo:** [https://apple-web-siteui.vercel.app](https://apple-web-siteui.vercel.app)

### Design Source

Application design reference (Figma):

[![Figma Design](https://img.shields.io/badge/Figma-Design%20Reference-00C4CC?style=for-the-badge&logo=figma&logoColor=white)](https://www.figma.com/design/ApgtD8vj8tvsMrZDYhcW6L/Apple-Website-UI-2023--apple.com---Community-?node-id=0-1&t=lMgcmTnJQasZ5nGx-1)

## Features

- Fastify-based REST API
- MongoDB + Mongoose for product management (listing, details, create, update, delete)
- Static file serving (SVG assets in `/public` folder)
- React + Vite client
- Responsive UI
- Tailwind CSS styling

## Tech Stack

### Frontend

- React.js
- React Router
- Tailwind CSS

### Backend

- Node.js
- Fastify
- MongoDB
- Mongoose

## Setup

### 1) Server (Backend) Setup

```bash
cd server
npm install
```

Configure environment variables:

- Copy `server/env.example` to `.env` and modify as needed.
- Variables used in this project:
  - `PORT` (default: 5000)
  - `NODE_ENV` (`development`/`production`)
  - `MONGO_URI` (MongoDB connection URI)
  - `CORS_ORIGIN` (comma-separated allowed origins; e.g., `http://localhost:5173`)

**Example server/.env:**

```env
# Server Environment Example
PORT=5000
NODE_ENV=development
MONGO_URI=mongodb://127.0.0.1:27017/apple_site
CORS_ORIGIN=http://localhost:5173
```

Start the server:

```bash
# development (hot reload):
npm run server

# production-like:
npm start
```

### 2) Client (Frontend) Setup

```bash
cd client
npm install
```

Environment variables:

- Copy `client/env.example` to `.env` and modify as needed.
- Variable used in this project:
  - `VITE_API_BASE_URL` (e.g., `http://localhost:5000`)

**Example client/.env:**

```env
# Client Environment Example
VITE_API_BASE_URL=http://localhost:5000
```

Start the development server:

```bash
npm run dev
```

## Access the Application

When both backend and frontend servers are running, typical addresses:

- Client: `http://localhost:5173`
- Server API: `http://localhost:5000`

The client's `VITE_API_BASE_URL` should point to the server address (default: `http://localhost:5000`).

## API Endpoints (Server)

- `GET /api/health` — service status
- `GET /api/products` — product list (optional `?featured=true|false`)
- `GET /api/products/:id` — product details
- `POST /api/products` — create product
- `PUT /api/products/:id` — update product
- `DELETE /api/products/:id` — delete product

## Project Commands

### Server (root/server)

- `npm run server` — development server (nodemon)
- `npm start` — normal startup

### Client (root/client)

- `npm run dev` — development server (Vite)
- `npm run build` — production build
- `npm run preview` — preview built output locally

## Notes

- The visual interface is developed following the Apple website concept and Figma design.
- Static SVG assets are served from the `/public` folder via Fastify static plugin.

## Contributing

Feel free to open issues or submit pull requests for feedback, suggestions, and improvements.

Happy coding! 🚀

