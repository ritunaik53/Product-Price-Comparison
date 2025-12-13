import puppeteer from "puppeteer";

export default async function scrapeCroma(searchQuery) {
  const url = `https://www.croma.com/searchB?q=${encodeURIComponent(
    searchQuery + ":relevance"
  )}&text=${encodeURIComponent(searchQuery)}`;

  const browser = await puppeteer.launch({
    headless: false,
    defaultViewport: null
  });

  const page = await browser.newPage();
  await page.goto(url, { waitUntil: "networkidle2" });

  // ⏳ Replace waitForTimeout with manual delay
  await new Promise(resolve => setTimeout(resolve, 6000));

  const products = await page.evaluate(() => {
    const results = [];

    const images = document.querySelectorAll("img[alt]");

    images.forEach(img => {
      if (!img.alt.toLowerCase().includes("iphone")) return;

      const card = img.closest("a");
      const priceEl = img.closest("li")?.querySelector("span[data-testid='price']");

      results.push({
        title: img.alt,
        img: img.src || img.getAttribute("data-src") || "",
        price: priceEl?.innerText || "No price",
        link: card?.href || "No link"
      });
    });

    return results;
  });

  await browser.close();
  return products;
}
