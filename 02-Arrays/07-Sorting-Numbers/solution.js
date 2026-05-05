function sortingNumbers(numbers) {
    const sorted = numbers.slice().sort((a, b) => a - b);
    const result = [];

    while (sorted.length > 0) {
        result.push(sorted.shift());

        if (sorted.length > 0) {
            result.push(sorted.pop());
        }
    }

    return result;
}
