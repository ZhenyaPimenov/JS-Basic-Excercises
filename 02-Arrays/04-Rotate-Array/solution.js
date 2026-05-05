function rotateArray(array, rotations) {
    const realRotations = rotations % array.length;

    for (let i = 0; i < realRotations; i++) {
        const lastElement = array.pop();
        array.unshift(lastElement);
    }

    console.log(array.join(' '));
}
