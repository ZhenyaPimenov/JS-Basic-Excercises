function storeCatalogue(input) {
    const products = input
        .map(line => {
            const [name, price] = line.split(' : ');
            return { name, price: Number(price) };
        })
        .sort((a, b) => a.name.localeCompare(b.name));

    let currentLetter = '';

    for (const product of products) {
        const firstLetter = product.name[0];

        if (firstLetter !== currentLetter) {
            currentLetter = firstLetter;
            console.log(currentLetter);
        }

        console.log(`  ${product.name}: ${product.price}`);
    }
}
