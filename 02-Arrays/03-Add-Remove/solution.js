function addRemove(commands) {
    const result = [];
    let currentNumber = 1;

    for (const command of commands) {
        if (command === 'add') {
            result.push(currentNumber);
        } else if (command === 'remove') {
            result.pop();
        }

        currentNumber++;
    }

    if (result.length === 0) {
        console.log('Empty');
    } else {
        console.log(result.join('\n'));
    }
}
