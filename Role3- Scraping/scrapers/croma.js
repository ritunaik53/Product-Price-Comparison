const puppeteer = require("puppeteer");

async function scrapeCroma(query) {
    const browser = await puppeteer.launch({ headless: "new", defaultViewport: null });
    const page = await browser.newPage();

    await page.setUserAgent(
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36"
    );

    const url = `https://www.croma.com/search/?text=${query}`;
    await page.goto(url, { waitUntil: "networkidle2" });
    await page.evaluate(() => new Promise(res => setTimeout(res, 3000)));

    const results = await page.evaluate(() => {
        const data = [];
        const items = document.querySelectorAll(".product-tile");

        items.forEach(item => {
            const titleEl = item.querySelector(".product-title a");
            const priceEl = item.querySelector(".final-price");

            if (titleEl && priceEl) {
                data.push({
                    title: titleEl.textContent.trim(),
                    price: priceEl.textContent.trim(),
                    link: titleEl.href
                });
            }
        });

        return data;
    });

    await browser.close();
    return results;
}

module.exports = scrapeCroma;
