function orbit(input) {
    const [rows, cols, starRow, starCol] = input;
    const matrix = [];

    for (let row = 0; row < rows; row++) {
        const currentRow = [];

        for (let col = 0; col < cols; col++) {
            const value = Math.max(Math.abs(row - starRow), Math.abs(col - starCol)) + 1;
            currentRow.push(value);
        }

        matrix.push(currentRow);
    }

    console.log(matrix.map(row => row.join(' ')).join('\n'));
}
