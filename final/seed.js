// fills the database, run with "npm run seed"
require("dotenv").config({ quiet: true });

const mongoose = require("mongoose");
const connectDB = require("./config/db");
const Product = require("./models/Product");

// P = (2 mod 5) + 8 = 10 products
const products = [
  { name: "Classic Pique Polo", price: 1495, category: "Men", image: "/images/Polo-1(1).webp", stock: 15,
    description: "A classic pique polo shirt crafted from premium cotton for a comfortable fit. Features a ribbed collar and cuffs, button placket, and embroidered logo on the chest." },
  { name: "Oversized Graphic Tee", price: 1245, category: "Men", image: "/images/tee-out.webp", stock: 3,
    description: "A relaxed oversized tee with a bold front graphic, dropped shoulders and a heavier cotton feel." },
  { name: "Straight Fit Jeans", price: 2495, category: "Men", image: "/images/Jeans-main.jpg", stock: 12,
    description: "Classic five-pocket jeans with a straight leg from hip to hem. Durable denim with a little stretch for comfort." },
  { name: "Pleated Trousers", price: 1995, category: "Men", image: "/images/plt-trs-out.webp", stock: 4,
    description: "Tailored trousers with front pleats and a clean straight leg. Dress them up or down." },
  { name: "Printed Lawn Kurta", price: 1995, category: "Women", image: "/images/prt-lawn-out.webp", stock: 20,
    description: "A light lawn kurta with an all-over print, round neckline and three-quarter sleeves. Perfect for warm days." },
  { name: "Satin Blouse", price: 1495, category: "Women", image: "/images/satin-top-out.webp", stock: 0,
    description: "A smooth satin blouse with a soft sheen, button front and relaxed fit." },
  { name: "Fleece Zip Hoodie", price: 2245, category: "Women", image: "/images/zip-out.webp", stock: 8,
    description: "A warm fleece hoodie with a full zip, drawstring hood and front pockets. Made for winter." },
  { name: "Boys Graphic Tee", price: 795, category: "Kids", image: "/images/kids-tee-out.webp", stock: 25,
    description: "A fun graphic tee for boys in soft, breathable cotton. Easy to wear for school or play." },
  { name: "Girls Printed Frock", price: 1345, category: "Kids", image: "/images/g-frock-out.webp", stock: 1,
    description: "A pretty printed frock for girls with a flared skirt and soft cotton lining." },
  { name: "Kids Fleece Hoodie", price: 1595, category: "Kids", image: "/images/g-hood-out.webp",
    description: "A soft fleece hoodie with a printed front and a warm hood for chilly days." } // no stock, so it gets the default 10
];

async function seed() {
  await connectDB();
  try {
    await Product.deleteMany({}); // remove old products first, so there are never duplicates
    await Product.insertMany(products);
    console.log(products.length + " products added");
  } catch (error) {
    console.log("Seeding failed:", error.message);
    process.exitCode = 1;
  }
  await mongoose.disconnect(); // close the connection so the script can end
}

seed();
