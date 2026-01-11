import puppeteer from "puppeteer";

export default async function scrapeFlipkart(searchQuery) {
  const url = `https://www.flipkart.com/search?q=${encodeURIComponent(searchQuery)}`;

  const browser = await puppeteer.launch({
    headless: true,
    args: ["--no-sandbox", "--disable-setuid-sandbox"],
  });

  const page = await browser.newPage();

  await page.setUserAgent(
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36"
  );

  await page.goto(url, { waitUntil: "domcontentloaded" });

  // close login popup
  try {
    await page.waitForSelector("button._2KpZ6l._2doB4z", { timeout: 3000 });
    await page.click("button._2KpZ6l._2doB4z");
  } catch {}

  await page.waitForFunction(
    () =>
      [...document.querySelectorAll("a[href]")].some(a =>
        a.getAttribute("href")?.includes("/p/")
      ),
    { timeout: 15000 }
  );

  const products = await page.evaluate(() => {
    const results = [];
    const seen = new Set();

    const links = Array.from(document.querySelectorAll("a[href]")).filter(
      a => a.href.includes("/p/") && a.innerText.trim().length > 10
    );

    for (const a of links) {
      const title = a.innerText.trim();
      const link = a.href;

      if (seen.has(link)) continue;
      seen.add(link);

      const card = a.closest("div");
      let price = "No price";

      if (card) {
        // ✅ strictly looking for known price selectors
        const sellingPriceEl =
          card.querySelector(".hZ3P6w") ||
          card.querySelector(".Nx9bqj") ||
          card.querySelector('[data-testid="product-price"]');

        if (sellingPriceEl && sellingPriceEl.innerText) {
          price = sellingPriceEl.innerText.trim();
        }
      }

      const img = card?.querySelector("img")?.src || "No image";

      results.push({ title, price, img, link });
    }

    return results;
  });

  await browser.close();
  return products;
}
