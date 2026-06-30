function Stack() {
    const items = [];

    function push(value) {
        return items.push(value);
    }

    function pop() {
        return items.pop();
    }
    function peek() {
        return items[items.length - 1];

    }
    function isEmpty() {
        return items.length == 0;
    }
    function size() {
        return items.length;
    }
    function clear() {
        items.length = 0;
    }
    function values() {
        return items;
    }

    return { push, pop, peek, isEmpty, size, clear, values };
}


module.exports = Stack;