# Assignment 4 - ESSENTIA with a Real Backend

**Same reference site as Assignment 2.**

This continues Assignment 3. The products no longer come from a local `products.json` file. They come from a real **Express + MongoDB** backend, and users can now register, log in and place orders that are saved in the database.

## Folder structure

```
Assignment-4/
├── client/        the frontend (HTML, CSS, JS, images)
└── server/        the backend (Express API + MongoDB)
```

## How to run

1. Make sure MongoDB is running on `mongodb://127.0.0.1:27017`.
2. Start the server:
   ```bash
   cd server
   npm install
   cp .env.example .env     # add your own JWT_SECRET
   npm run seed
   npm run dev
   ```
3. Open **http://localhost:5000** in the browser.

The full API list and setup details are in [server/README.md](server/README.md).

## What is new compared to Assignment 3

- **REST API:** `GET /api/products`, `GET /api/products/:id`, `POST /api/auth/register`, `POST /api/auth/login`, `POST /api/orders`, `GET /api/orders/my`
- **Database:** products, users and orders are stored in MongoDB.
- **Passwords** are hashed with bcrypt and never stored as plain text.
- **Token login (JWT):** only a logged-in user can place an order or see their orders.
- **Middleware:** a custom request logger and a custom auth check, plus JSON 404 and error handlers.
- **Status codes:** 200, 201, 400, 401, 404, 409 and 500, each used where it fits.
- **New pages:** Login, Register and My Orders. The header shows the logged-in user's name and a Logout link.
- **Checkout** now sends the cart to the server. The server checks the details again and works out prices and totals from the database.
