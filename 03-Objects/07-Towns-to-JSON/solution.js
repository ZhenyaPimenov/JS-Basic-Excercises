function townsToJSON(input) {
    const towns = [];

    for (let i = 1; i < input.length; i++) {
        const tokens = input[i]
            .split('|')
            .map(token => token.trim())
            .filter(token => token !== '');

        const town = tokens[0];
        const latitude = Number(Number(tokens[1]).toFixed(2));
        const longitude = Number(Number(tokens[2]).toFixed(2));

        towns.push({
            Town: town,
            Latitude: latitude,
            Longitude: longitude
        });
    }

    return JSON.stringify(towns);
}
