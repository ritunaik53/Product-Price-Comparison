import puppeteer from "puppeteer";

export default async function scrapeCroma(searchQuery) {
    const url = `https://www.croma.com/searchB?q=${encodeURIComponent(searchQuery + ":relevance")}&text=${encodeURIComponent(searchQuery)}`;

    const browser = await puppeteer.launch({
        headless: false,
        defaultViewport: null
    });

    const page = await browser.newPage();
    await page.goto(url, { waitUntil: "networkidle2", timeout: 40000 }); // increased timeout

    // ✅ Wait for product container to load
    await page.waitForSelector("ul.products-listing", { timeout: 40000 }).catch(() => {});

    const products = await page.evaluate(() => {
        const results = [];
        const images = document.querySelectorAll("img[alt]");

        images.forEach(img => {
            const card = img.closest("a");
            const priceEl = img.closest("li")?.querySelector(
                "div.product-info > div.price-rating-wrap.plp-price-margin.plp-prices"
            );

            let priceText = priceEl?.innerText.trim() || "No price";
            const price = priceText.split("\n")[0];

            results.push({
                title: img.alt,
                img: img.src || img.getAttribute("data-src") || "",
                price: price,
                link: card?.href || "No link"
            });
        });

        return results;
    });

    await browser.close();
    return products;
}
