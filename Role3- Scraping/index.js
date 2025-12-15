import { scrapeAmazon } from "./scrapers/amazon.js";
import scrapeFlipkart from "./scrapers/flipkart.js";
import scrapeCroma from "./scrapers/croma.js";
import scrapeReliance from "./scrapers/reliancedigital.js";

//AMAZON → BACKEND API CALL
const query = "iphone 15";

const amazonProducts = await scrapeAmazon(query);

await fetch("http://localhost:5000/api/products", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({
    query: query,
    source: "amazon",
    products: amazonProducts
  })
});

console.log("Amazon products sent to backend");

//FLIPKART → BACKEND API CALL
const flipkartProducts = await scrapeFlipkart(query);

await fetch("http://localhost:5000/api/products", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({
    query: query,
    source: "flipkart",
    products: flipkartProducts
  })
});

console.log("Flipkart products sent to backend");

//CROMA → BACKEND API CALL
const cromaProducts = await scrapeCroma(query);

await fetch("http://localhost:5000/api/products", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({
    query: query,
    source: "croma",
    products: cromaProducts
  })
});

console.log("Croma products sent to backend");

//RELIANCE DIGITAL → BACKEND API CALL
const relianceProducts = await scrapeReliance(query);

await fetch("http://localhost:5000/api/products", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({
    query: query,
    source: "reliance",
    products: relianceProducts
  })
});

console.log("Reliance products sent to backend");



async function testAllScrapers(query) {
    console.log("Running scrapers for:", query);

    const a = await scrapeAmazon(query);
    console.log("Amazon:", a.length, "items");

    const f = await scrapeFlipkart(query);
    console.log("Flipkart:", f.length, "items");

    const c = await scrapeCroma(query);
    console.log("Croma:", c.length, "items");

    const r = await scrapeReliance(query);
    console.log("Reliance Digital:", r.length, "items");
}

testAllScrapers("iphone 15");


