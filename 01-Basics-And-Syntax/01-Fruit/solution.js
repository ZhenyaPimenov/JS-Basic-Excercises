function fruit(type, grams, pricePerKg) {
    const kilograms = grams / 1000;
    const money = kilograms * pricePerKg;

    console.log(`I need $${money.toFixed(2)} to buy ${kilograms.toFixed(2)} kilograms ${type}.`);
}
