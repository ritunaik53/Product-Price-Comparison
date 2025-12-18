import puppeteer from 'puppeteer';

export async function scrapeAmazon(searchQuery) {
    const url = `https://www.amazon.in/s?k=${encodeURIComponent(searchQuery)}`;
    
    const browser = await puppeteer.launch({ headless: true });
    const page = await browser.newPage();

    await page.setUserAgent(
        'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
    );

    await page.goto(url, { waitUntil: 'networkidle2' });
    await page.waitForSelector('div[data-component-type="s-search-result"]');

    const products = await page.$$eval(
        'div[data-component-type="s-search-result"]',
        items =>
            items.map(item => {

                // ✅ FIXED TITLE
                const titleSpans = item.querySelectorAll('h2 span');
                let title = 'No title';

                for (const span of titleSpans) {
                    const text = span.innerText?.trim();
                    if (text && text.length > title.length) {
                        title = text;
                    }
                }

                // ✅ FIXED LINK
                const linkEl = item.querySelector('a.a-link-normal.s-no-outline');
                const link = linkEl
                    ? `https://www.amazon.in${linkEl.getAttribute('href')}`
                    : 'No link';

                // Price
                const priceEl = item.querySelector('.a-price .a-offscreen');
                const price = priceEl?.innerText || 'No price';

                // Image
                const img = item.querySelector('img.s-image')?.src || 'No image';

                return { title, price, link, img };
            })
    );

    await browser.close();
    return products;
}
