function ticTacToe(moves) {
    const board = [
        [false, false, false],
        [false, false, false],
        [false, false, false]
    ];

    let currentPlayer = 'X';

    function hasWinner(player) {
        for (let i = 0; i < 3; i++) {
            if (board[i][0] === player && board[i][1] === player && board[i][2] === player) {
                return true;
            }

            if (board[0][i] === player && board[1][i] === player && board[2][i] === player) {
                return true;
            }
        }

        if (board[0][0] === player && board[1][1] === player && board[2][2] === player) {
            return true;
        }

        if (board[0][2] === player && board[1][1] === player && board[2][0] === player) {
            return true;
        }

        return false;
    }

    function isFull() {
        return board.every(row => row.every(cell => cell !== false));
    }

    function printBoard() {
        console.log(board.map(row => row.join('\t')).join('\n'));
    }

    for (const move of moves) {
        const [row, col] = move.split(' ').map(Number);

        if (board[row][col] !== false) {
            console.log('This place is already taken. Please choose another!');
            continue;
        }

        board[row][col] = currentPlayer;

        if (hasWinner(currentPlayer)) {
            console.log(`Player ${currentPlayer} wins!`);
            printBoard();
            return;
        }

        if (isFull()) {
            console.log('The game ended! Nobody wins :(');
            printBoard();
            return;
        }

        currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
    }
}
