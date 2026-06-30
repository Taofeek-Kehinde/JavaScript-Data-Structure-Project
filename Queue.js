function Queue() {
    const items = [];

    function enqueue(value) {
        return items.push(value);
    }

    function dequeue() {
        return items.shift();
    }

    function front() {
        return items[0];
    }

    function rear() {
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

    return { enqueue, dequeue, front, rear, isEmpty, size, clear, values };
}

module.exports = Queue; 