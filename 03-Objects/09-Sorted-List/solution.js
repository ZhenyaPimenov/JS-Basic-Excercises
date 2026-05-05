function createSortedList() {
    const list = [];

    return {
        add(element) {
            list.push(element);
            list.sort((a, b) => a - b);
            this.size = list.length;
        },
        remove(index) {
            if (index >= 0 && index < list.length) {
                list.splice(index, 1);
                this.size = list.length;
            }
        },
        get(index) {
            if (index >= 0 && index < list.length) {
                return list[index];
            }
        },
        size: 0
    };
}
