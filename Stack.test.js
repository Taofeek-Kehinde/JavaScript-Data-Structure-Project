const stack = require('./Stack');

test('test that the stack is working', () => {
  const myStack = new stack();

  myStack.push(10);
  myStack.push(20);
  expect(myStack.size()).toBe(2);
  expect(myStack.values()).toEqual([10, 20]);

  expect(myStack.peek()).toBe(20);

  expect(myStack.pop()).toBe(20);
  expect(myStack.size()).toBe(1);

  expect(myStack.isEmpty()).toBe(false);
  myStack.clear();
  expect(myStack.isEmpty()).toBe(true);
});
