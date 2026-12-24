// limits that come from my roll number FA24-BCS-002
const N = 2;

const PAGE_SIZE = (N % 4) + 4; // S = 6 products on one page
const LOW_STOCK = (N % 6) + 2; // L = 4, stock below this is "Low stock"

module.exports = { PAGE_SIZE, LOW_STOCK };
