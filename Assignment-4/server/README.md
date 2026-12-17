# ESSENTIA Server

Backend for the ESSENTIA store, built with **Node.js + Express** and **MongoDB** (through Mongoose).

## What it needs

- Node.js 18 or newer
- MongoDB running locally on the default port: `mongodb://127.0.0.1:27017`
  The server uses a database called `essentia`, which MongoDB creates by itself on first use. Its collections are `products`, `users` and `orders`.

## How to run

```bash
cd server
npm install                 # downloads the packages into node_modules
cp .env.example .env        # then put your own long random JWT_SECRET in .env
npm run seed                # copies data/products.json into MongoDB (24 products)
npm run dev                 # starts the server and restarts it when a file changes
```

Then open **http://localhost:5000**. The same server sends both the website (from `../client`) and the API.

`npm start` runs the server without auto-restart.

## .env settings

| Name | Example | Use |
|---|---|---|
| `PORT` | `5000` | Port the server listens on |
| `MONGO_URI` | `mongodb://127.0.0.1:27017/essentia` | Address of the database |
| `JWT_SECRET` | a long random string | Signs the login tokens. Keep it secret. |

## API

| Method | URL | Login needed | Success | Errors |
|---|---|---|---|---|
| GET | `/api/products` | No | 200 list of products | 500 |
| GET | `/api/products/:id` | No | 200 one product | 404 not found |
| POST | `/api/auth/register` | No | 201 account created | 400 bad data, 409 email already used |
| POST | `/api/auth/login` | No | 200 token + user | 400 missing fields, 401 wrong email or password |
| POST | `/api/orders` | **Yes** | 201 order created | 400 bad cart or details, 401 not logged in, 404 product not found |
| GET | `/api/orders/my` | **Yes** | 200 the user's orders | 401 not logged in |

Protected routes need this header: `Authorization: Bearer <token from login>`

Example body for `POST /api/orders`:

```json
{
  "items": [{ "id": "men-polos-1", "size": "M", "qty": 2 }],
  "shippingDetails": { "name": "Ali Khan", "email": "ali@gmail.com", "phone": "0300-1234567", "address": "House 1, Street 2, Lahore" }
}
```

The server looks up names and prices in the database itself, so a changed price sent from the browser is ignored.

## Folders

```
server.js        starts everything: middleware, routes, database connection
config/          database connection
models/          Mongoose schemas: Product, User, Order
controllers/     what each route does
routes/          which URL goes to which controller
middleware/      logger (custom), auth check (custom), 404 and error handlers
data/            products.json and the seed script
```
