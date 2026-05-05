function sortByTwoCriteria(array) {
    array
        .sort((a, b) => a.length - b.length || a.localeCompare(b))
        .forEach(element => console.log(element));
}
