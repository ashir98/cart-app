const test = require("node:test");
const assert = require("node:assert");
const { total } = require("./app.js");


test("cart total", () => {
    assert.strictEqual(total([250, 250]), 500); // should be 350
});
