import puppeteer from "puppeteer";

export default async function scrapeReliance(query) {
    const browser = await puppeteer.launch({ headless: false, defaultViewport: null });
    const page = await browser.newPage();

    await page.goto(`https://www.reliancedigital.in/search?q=${encodeURIComponent(query)}`, {
        waitUntil: "networkidle2"
    });

    await new Promise(res => setTimeout(res, 3000));

    const results = await page.evaluate(() => {
        const data = [];
        const items = document.querySelectorAll(".product-card");

        items.forEach(item => {
            const titleEl = item.querySelector(".product-title a");
            const priceEl = item.querySelector(".new-price");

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
