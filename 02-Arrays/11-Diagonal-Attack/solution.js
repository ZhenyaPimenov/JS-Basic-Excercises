function diagonalAttack(input) {
    const matrix = input.map(row => row.split(' ').map(Number));

    let mainDiagonalSum = 0;
    let secondaryDiagonalSum = 0;

    for (let i = 0; i < matrix.length; i++) {
        mainDiagonalSum += matrix[i][i];
        secondaryDiagonalSum += matrix[i][matrix.length - 1 - i];
    }

    if (mainDiagonalSum === secondaryDiagonalSum) {
        for (let row = 0; row < matrix.length; row++) {
            for (let col = 0; col < matrix[row].length; col++) {
                const isMainDiagonal = row === col;
                const isSecondaryDiagonal = col === matrix.length - 1 - row;

                if (!isMainDiagonal && !isSecondaryDiagonal) {
                    matrix[row][col] = mainDiagonalSum;
                }
            }
        }
    }

    console.log(matrix.map(row => row.join(' ')).join('\n'));
}
