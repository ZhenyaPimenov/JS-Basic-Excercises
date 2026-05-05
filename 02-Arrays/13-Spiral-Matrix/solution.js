function spiralMatrix(rows, cols) {
    const matrix = Array.from({ length: rows }, () => Array(cols).fill(0));

    let top = 0;
    let bottom = rows - 1;
    let left = 0;
    let right = cols - 1;
    let number = 1;

    while (top <= bottom && left <= right) {
        for (let col = left; col <= right; col++) {
            matrix[top][col] = number++;
        }
        top++;

        for (let row = top; row <= bottom; row++) {
            matrix[row][right] = number++;
        }
        right--;

        for (let col = right; col >= left; col--) {
            matrix[bottom][col] = number++;
        }
        bottom--;

        for (let row = bottom; row >= top; row--) {
            matrix[row][left] = number++;
        }
        left++;
    }

    console.log(matrix.map(row => row.join(' ')).join('\n'));
}
