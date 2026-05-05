function lowestPrices(input) {
    const products = new Map();

    for (const line of input) {
        const [town, product, priceText] = line.split(' | ');
        const price = Number(priceText);

        if (!products.has(product) || products.get(product).price > price) {
            products.set(product, { town, price });
        }
    }

    for (const [product, data] of products) {
        console.log(`${product} -> ${data.price} (${data.town})`);
    }
}
