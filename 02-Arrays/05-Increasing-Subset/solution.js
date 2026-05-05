function increasingSubset(array) {
    const result = [];
    let biggest = array[0];

    for (const number of array) {
        if (number >= biggest) {
            result.push(number);
            biggest = number;
        }
    }

    return result;
}
