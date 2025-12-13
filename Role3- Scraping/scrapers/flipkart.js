import puppeteer from "puppeteer";

export default async function scrapeFlipkart(searchQuery) {
    const url = `https://www.flipkart.com/search?q=${encodeURIComponent(searchQuery)}`;

    const browser = await puppeteer.launch({
        headless: true,
        args: ["--no-sandbox", "--disable-setuid-sandbox"]
    });

    const page = await browser.newPage();

    await page.setUserAgent(
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36"
    );

    await page.goto(url, { waitUntil: "domcontentloaded" });

    // Close login popup if it appears
    try {
        await page.waitForSelector("button._2KpZ6l._2doB4z", { timeout: 3000 });
        await page.click("button._2KpZ6l._2doB4z");
    } catch (e) {}

    await page.waitForSelector("div.jIjQ8S", { timeout: 15000 });

    const products = await page.$$eval("div.jIjQ8S", items =>
        items.map(item => {
            const title = item.querySelector(".RG5Slk")?.innerText || "No title";
            const price = item.querySelector(".hZ3P6w")?.innerText || "No price";
            const img = item.querySelector("img.UCc1lI")?.src || "No image";
            const linkPath = item.querySelector("a.k7wcnx")?.getAttribute("href") || "";
            const link = linkPath ? `https://www.flipkart.com${linkPath}` : "No link";

            return { title, price, img, link };
        })
    );

    await browser.close();
    return products;
}
