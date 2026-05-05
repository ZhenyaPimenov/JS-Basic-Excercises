function cookingByNumbers(number, op1, op2, op3, op4, op5) {
    let result = Number(number);
    const operations = [op1, op2, op3, op4, op5];

    for (const operation of operations) {
        if (operation === 'chop') {
            result /= 2;
        } else if (operation === 'dice') {
            result = Math.sqrt(result);
        } else if (operation === 'spice') {
            result += 1;
        } else if (operation === 'bake') {
            result *= 3;
        } else if (operation === 'fillet') {
            result *= 0.8;
        }

        console.log(result);
    }
}
