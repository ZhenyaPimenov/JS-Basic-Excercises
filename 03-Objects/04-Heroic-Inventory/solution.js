function heroicInventory(input) {
    const heroes = [];

    for (const line of input) {
        const [name, level, itemsText] = line.split(' / ');
        const hero = {
            name: name,
            level: Number(level),
            items: itemsText ? itemsText.split(', ') : []
        };

        heroes.push(hero);
    }

    return JSON.stringify(heroes);
}
