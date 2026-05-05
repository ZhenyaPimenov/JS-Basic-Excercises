function calorieObject(input) {
    const result = {};

    for (let i = 0; i < input.length; i += 2) {
        const product = input[i];
        const calories = Number(input[i + 1]);

        result[product] = calories;
    }

    console.log(result);
}
