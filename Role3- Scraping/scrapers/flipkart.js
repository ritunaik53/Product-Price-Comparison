import puppeteer from "puppeteer";

export default async function scrapeFlipkart(query) {
    const browser = await puppeteer.launch({
        headless: false,
        defaultViewport: null
    });
    const page = await browser.newPage();

    await page.goto(`https://www.flipkart.com/search?q=${encodeURIComponent(query)}`, {
        waitUntil: "networkidle2"
    });

    await new Promise(res => setTimeout(res, 3000));

    const data = await page.evaluate(() => {
        const items = [];
        const blocks = document.querySelectorAll("._1AtVbE");

        blocks.forEach(block => {
            const titleEl = block.querySelector("div._4rR01T");
            const priceEl = block.querySelector("div._30jeq3._1_WHN1");
            const linkEl = block.querySelector("a._1fQZEK");

            if (titleEl && priceEl && linkEl) {
                items.push({
                    title: titleEl.innerText.trim(),
                    price: priceEl.innerText.trim(),
                    link: "https://www.flipkart.com" + linkEl.getAttribute("href")
                });
            }
        });

        return items;
    });

    await browser.close();
    return data;
}
