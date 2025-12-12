const puppeteer = require("puppeteer");

async function scrapeAmazon(query) {
  let browser;
  try {
    browser = await puppeteer.launch({ headless: true });
    const page = await browser.newPage();

    await page.setUserAgent(
      "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36"
    );

    const url = `https://www.amazon.in/s?k=${query}`;
    await page.goto(url, { waitUntil: "networkidle2" });

    // Extract products safely
    const results = await page.evaluate(() => {
      const data = [];
      const items = document.querySelectorAll("[data-component-type='s-search-result']");
      items.forEach(item => {
        const titleElement = item.querySelector("h2 a span");
        const linkElement = item.querySelector("h2 a");
        const priceElement = item.querySelector(".a-price-whole");
        if (titleElement && priceElement && linkElement) {
          data.push({
            title: titleElement.textContent.trim(),
            price: priceElement.textContent.trim(),
            link: "https://www.amazon.in" + linkElement.getAttribute("href"),
          });
        }
      });
      return data;
    });

    return results;
  } catch (err) {
    // If anything fails, just return an empty array
    return [];
  } finally {
    if (browser) await browser.close();
  }
}

module.exports = scrapeAmazon;
