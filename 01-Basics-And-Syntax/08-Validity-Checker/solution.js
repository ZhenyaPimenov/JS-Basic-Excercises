function validityChecker(x1, y1, x2, y2) {
    function checkDistance(firstX, firstY, secondX, secondY) {
        const distance = Math.sqrt(
            Math.pow(secondX - firstX, 2) + Math.pow(secondY - firstY, 2)
        );

        const status = Number.isInteger(distance) ? 'valid' : 'invalid';

        console.log(`{${firstX}, ${firstY}} to {${secondX}, ${secondY}} is ${status}`);
    }

    checkDistance(x1, y1, 0, 0);
    checkDistance(x2, y2, 0, 0);
    checkDistance(x1, y1, x2, y2);
}
