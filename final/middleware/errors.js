// 404 and 500 pages

// the product id is wrong or not in the database
function productNotFound(req, res) {
  res.status(404).render("error", {
    title: "ESSENTIA | Product not found",
    code: 404,
    heading: "Product not found",
    message: "Sorry, we could not find this product."
  });
}

// no route matched the url
function pageNotFound(req, res) {
  res.status(404).render("error", {
    title: "ESSENTIA | Page not found",
    code: 404,
    heading: "Page not found",
    message: "Sorry, this page does not exist."
  });
}

// four parameters tell Express that this handles errors
function errorHandler(err, req, res, next) {
  console.error(err); // full details only in the terminal
  res.status(500).render("error", {
    title: "ESSENTIA | Something went wrong",
    code: 500,
    heading: "Something went wrong",
    message: "Please try again in a little while."
  });
}

module.exports = { productNotFound, pageNotFound, errorHandler };
