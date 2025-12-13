import puppeteer from "puppeteer";

export default async function scrapeReliance(query) {
  const url = `https://www.reliancedigital.in/collection/iphone-15-250110/?is_available=true&page_no=1&page_size=12&page_type=number&q=${encodeURIComponent(query)}`;

  const browser = await puppeteer.launch({ headless: false, defaultViewport: null });
  const page = await browser.newPage();
  await page.goto(url, { waitUntil: "networkidle2" });

  // Wait for the main product grid to load
  await page.waitForSelector("div.main-grid div.card-info-container", { timeout: 20000 }).catch(() => {});

  // Small delay to ensure lazy-loaded prices/images
  await new Promise(res => setTimeout(res, 3000));

  const products = await page.evaluate(() => {
    const items = [];
    const cards = document.querySelectorAll("div.main-grid div.card-info-container");

    cards.forEach(card => {
      const imgEl = card.querySelector("img.fy__img");
      const linkEl = card.querySelector("a");
      const priceEl = card.querySelector("span[data-testid='price']"); // adjust if needed

      if (imgEl && linkEl) {
        items.push({
          title: imgEl.alt || "No title",
          img: imgEl.src || imgEl.getAttribute("data-src") || "No image",
          price: priceEl?.innerText || "No price",
          link: linkEl.href || "No link"
        });
      }
    });

    return items;
  });

  await browser.close();
  return products;
}
