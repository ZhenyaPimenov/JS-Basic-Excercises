function jansNotation(input) {
    const stack = [];

    const operations = {
        '+': (a, b) => a + b,
        '-': (a, b) => a - b,
        '*': (a, b) => a * b,
        '/': (a, b) => a / b
    };

    for (const element of input) {
        if (typeof element === 'number') {
            stack.push(element);
            continue;
        }

        if (stack.length < 2) {
            console.log('Error: not enough operands!');
            return;
        }

        const secondNumber = stack.pop();
        const firstNumber = stack.pop();
        const result = operations[element](firstNumber, secondNumber);

        stack.push(result);
    }

    if (stack.length > 1) {
        console.log('Error: too many operands!');
    } else {
        console.log(stack[0]);
    }
}
