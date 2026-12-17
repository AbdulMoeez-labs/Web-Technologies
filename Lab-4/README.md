# Lab 4 - Your First API Endpoint

A small **Node.js + Express** server with one route, `GET /api/products`. It returns 6 hardcoded products as JSON with status 200. The page in `public/` fetches that route and shows the products as cards.

## How to run

```bash
cd Lab-4
npm install
npm start
```

- Page: http://localhost:3000
- Raw JSON: http://localhost:3000/api/products

## Files

```
server.js            Express server, the products array and the GET /api/products route
public/index.html    the page
public/script.js     fetches /api/products and builds the cards
public/style.css     card styles
package.json         dependencies (express) and the start script
```
