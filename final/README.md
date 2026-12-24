# ESSENTIA - Web Technologies Lab Final

**Name:** Abdul Moeez
**Roll number:** FA24-BCS-002

ESSENTIA is a clothing store. It continues my Assignment 2 with Express, EJS and MongoDB.

## My personal numbers

- N = 02 (last two digits of my roll number)
- P = (2 mod 5) + 8 = **10** products in the database
- S = (2 mod 4) + 4 = **6** products on one page
- L = (2 mod 6) + 2 = **4**, so stock 1, 2 or 3 is "Low stock"

## How to run

You need Node.js and a running MongoDB.

1. Open a terminal in the `final` folder.
2. Copy `.env.example` to a new file named `.env` and fill in the values:

| Variable | Meaning |
|---|---|
| `PORT` | port of the server, 3000 if left out |
| `MONGO_URI` | address of the MongoDB database |
| `ADMIN_PASSWORD` | password for the admin login |
| `SESSION_SECRET` | long random text that signs the session cookie |

3. Run these commands:

```
npm install
npm run seed
npm start
```

4. Open http://localhost:3000 for the store and http://localhost:3000/admin/login for the admin pages.

`npm run seed` deletes all products first and then adds the 10 products again.

## Routes

| Route | What it does |
|---|---|
| `GET /` | home page with search (`q`), `category`, `sort` and `page` |
| `GET /products/:id` | page of one product, 404 if it does not exist |
| `GET /admin/login` | login form |
| `POST /admin/login` | checks the password and starts the admin session |
| `POST /admin/logout` | ends the session |
| `GET /admin/products` | table of all products |
| `GET /admin/products/new` | empty form for a new product |
| `POST /admin/products` | saves the new product |
| `GET /admin/products/:id/edit` | form filled with the product |
| `POST /admin/products/:id` | saves the changes |
| `POST /admin/products/:id/delete` | deletes the product |

All admin routes except the two login routes need a logged in admin. Any other url shows the 404 page.

## Files changed

Added:

- `app.js` - starts the server, middleware and routes
- `seed.js` - fills the database
- `config/db.js` - connects to MongoDB
- `config/limits.js` - my numbers S and L
- `models/Product.js` - fields and rules of a product
- `routes/shop.js` - home page and product page
- `routes/admin.js` - login, logout and add, edit, delete
- `middleware/errors.js` - 404 and 500 pages
- `middleware/requireAdmin.js` - stops visitors who are not logged in
- `views/index.ejs`, `views/product.ejs`, `views/error.ejs`
- `views/admin/login.ejs`, `views/admin/products.ejs`, `views/admin/form.ejs`
- `views/partials/header.ejs`, `views/partials/footer.ejs`, `views/partials/admin-banner.ejs`
- `public/bootstrap.min.css` - Bootstrap 5.3.3, saved in the project
- `package.json`, `package-lock.json`, `.env.example`, `.gitignore`, `README.md`
- `FA24-BCS-002-final.pdf` - submission PDF

Changed or moved from Assignment 2:

- `styles.css` moved to `public/styles.css`, with new styles added
- `images/` moved to `public/images/`, the pictures are the same
- `index.html` and `product.html` removed, replaced by the EJS views

## AI tools used

- Claude (Claude Code), used to write and test the code and to prepare this README and the PDF
