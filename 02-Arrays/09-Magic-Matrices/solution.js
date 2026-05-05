function magicMatrices(matrix) {
    const targetSum = matrix[0].reduce((sum, number) => sum + number, 0);

    for (let row = 0; row < matrix.length; row++) {
        const rowSum = matrix[row].reduce((sum, number) => sum + number, 0);

        if (rowSum !== targetSum) {
            return false;
        }
    }

    for (let col = 0; col < matrix.length; col++) {
        let colSum = 0;

        for (let row = 0; row < matrix.length; row++) {
            colSum += matrix[row][col];
        }

        if (colSum !== targetSum) {
            return false;
        }
    }

    return true;
}
