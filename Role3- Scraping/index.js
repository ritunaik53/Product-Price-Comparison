const amazon = require("./scrapers/amazon");
const flipkart = require("./scrapers/flipkart");
const croma = require("./scrapers/croma");
const reliance = require("./scrapers/reliancedigital");

async function testAllScrapers(query) {
    console.log("Running scrapers for:", query);

    const a = await amazon(query);
    console.log("Amazon:", a.length, "items");

    const f = await flipkart(query);
    console.log("Flipkart:", f.length, "items");

    const c = await croma(query);
    console.log("Croma:", c.length, "items");

    const r = await reliance(query);
    console.log("Reliance Digital:", r.length, "items");
}

testAllScrapers("iphone 15");
