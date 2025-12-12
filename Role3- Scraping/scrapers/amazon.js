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

    const products = await page.$$eval('div[data-component-type="s-search-result"]', items =>
        items.map(item => {
            const title = item.querySelector('h2 a span')?.innerText || 'No title';
            const link = item.querySelector('h2 a')?.href || 'No link';
            const priceWhole = item.querySelector('.a-price-whole')?.innerText || '';
            const priceFraction = item.querySelector('.a-price-fraction')?.innerText || '';
            const price = priceWhole ? `${priceWhole}${priceFraction}` : 'No price';
            const img = item.querySelector('img.s-image')?.src || 'No image';
            const rating = item.querySelector('.a-icon-star-small span.a-icon-alt')?.innerText || 'No rating';
            const reviews = item.querySelector('.a-size-base.s-underline-text')?.innerText || 'No reviews';
            return { title, link, price, img, rating, reviews };
        })
    );

    await browser.close();
    return products;
}
