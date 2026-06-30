function Set() {
    let items = [];

    function has(value) {
        for (let index = 0; index < items.length; index++) {
            if (items[index] == value) {
                return true;
            }
        }
        return false;
    }

    function add(value) {
        if (has(value) == false) {
            items.push(value);
        }
    }

    function remove(value) {
        let updatedItems = [];
        for (let index = 0; index < items.length; index++) {
            if (items[index] != value) {
                updatedItems.push(items[index]);
            }
        }
        items = updatedItems;
    }

    function size() {
        return items.length;
    }

    function clear() {
        items = [];
    }

    function values() {
        return items;
    }

    return { add, remove, has, size, clear, values };
}

module.exports = Set;


