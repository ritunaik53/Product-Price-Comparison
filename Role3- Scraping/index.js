import { scrapeAmazon } from "./scrapers/amazon.js";
import scrapeFlipkart from "./scrapers/flipkart.js";
import scrapeCroma from "./scrapers/croma.js";
import scrapeReliance from "./scrapers/reliancedigital.js";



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


