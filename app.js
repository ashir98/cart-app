function total(prices) {
 return prices.reduce((sum, p) => sum + p, 0); // add all prices
}
if (typeof module !== "undefined") module.exports = { total }; // for the test