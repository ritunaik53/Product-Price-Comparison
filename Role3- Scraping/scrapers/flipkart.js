const puppeteer = require("puppeteer");

async function scrapeFlipkart(query) {
  const browser = await puppeteer.launch({
    headless: "new",               // ✔ invisible browser
    defaultViewport: null
  });

  const page = await browser.newPage();

  const url = `https://www.flipkart.com/search?q=${query}`;
  await page.goto(url, { waitUntil: "networkidle2" });

  // Delay to allow dynamic items to load
  await page.evaluate(() => new Promise(res => setTimeout(res, 3000)));

  const results = await page.evaluate(() => {
    const data = [];
    const items = document.querySelectorAll("._1AtVbE");

    items.forEach(item => {
      const title = item.querySelector("div._4rR01T");
      const price = item.querySelector("div._30jeq3");
      const link = item.querySelector("a");

      if (title && price && link) {
        data.push({
          title: title.textContent.trim(),
          price: price.textContent.trim(),
          link: "https://www.flipkart.com" + link.getAttribute("href")
        });
      }
    });

    return data;
  });

  await browser.close();
  return results;
}

module.exports = scrapeFlipkart;
