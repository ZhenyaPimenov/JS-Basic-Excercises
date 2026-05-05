function sameNumbers(number) {
    const digits = number.toString();
    const firstDigit = digits[0];

    let areSame = true;
    let sum = 0;

    for (const digit of digits) {
        if (digit !== firstDigit) {
            areSame = false;
        }

        sum += Number(digit);
    }

    console.log(areSame);
    console.log(sum);
}
