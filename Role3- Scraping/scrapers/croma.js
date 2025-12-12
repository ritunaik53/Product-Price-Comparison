import puppeteer from "puppeteer";

export default async function scrapeCroma(query) {
    const browser = await puppeteer.launch({ headless: false, defaultViewport: null });
    const page = await browser.newPage();

    await page.goto(`https://www.croma.com/search/?text=${encodeURIComponent(query)}`, {
        waitUntil: "networkidle2"
    });

    await new Promise(res => setTimeout(res, 3000));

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
