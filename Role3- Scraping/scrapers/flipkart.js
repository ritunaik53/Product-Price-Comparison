const products = await page.evaluate(() => {
  const results = [];
  const seen = new Set();

  // product cards
  const cards = document.querySelectorAll("div[data-id]");

  cards.forEach(card => {
    const titleEl =
      card.querySelector("a[title]") ||
      card.querySelector("a.IRpwTa") ||
      card.querySelector("a.s1Q9rs");

    if (!titleEl) return;

    const title = titleEl.innerText.trim();
    const link = titleEl.href;

    if (seen.has(link)) return;
    seen.add(link);

    // ✅ PRICE — strict priority order
    let price = "No price";

    const priceEl =
      card.querySelector(".hZ3P6w.bnqy13") || // ✅ main selling price
      card.querySelector(".hZ3P6w") ||
      card.querySelector(".Nx9bqj") ||
      card.querySelector("._30jeq3");

    if (priceEl && priceEl.innerText) {
      price = priceEl.innerText.trim();
    }

    const img =
      card.querySelector("img")?.src ||
      card.querySelector("img")?.getAttribute("data-src") ||
      "No image";

    results.push({ title, price, img, link });
  });

  return results;
});
