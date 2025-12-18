import puppeteer from "puppeteer";

export default async function scrapeCroma(searchQuery) {
    const url = `https://www.croma.com/searchB?q=${encodeURIComponent(searchQuery + ":relevance")}&text=${encodeURIComponent(searchQuery)}`;

    const browser = await puppeteer.launch({
        headless: false,
        defaultViewport: null
    });

    const page = await browser.newPage();
    await page.goto(url, { waitUntil: "networkidle2" });

    // ⏳ Wait for page content to load
    await new Promise(resolve => setTimeout(resolve, 6000));

    const products = await page.evaluate(() => {
        const results = [];
        const images = document.querySelectorAll("img[alt]");

        images.forEach(img => {
            if (!img.alt.toLowerCase().includes("iphone")) return;

            const card = img.closest("a");

            // ✅ FIXED & CLEANED PRICE
            const priceEl = img.closest("#\\33 00738")?.querySelector(
                "div.product-info > div.price-rating-wrap.plp-price-margin.plp-prices"
            );
            let priceText = priceEl?.innerText.trim() || "No price";
            const price = priceText.split("\n")[0]; // Take only the first line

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
