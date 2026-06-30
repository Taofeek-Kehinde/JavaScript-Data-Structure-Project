
const Queue = require('./Queue');

test('test that the queue is working', () => {
  const myQueue =  new Queue(); 

  expect(myQueue.isEmpty()).toBe(true);
  expect(myQueue.size()).toBe(0);


  myQueue.enqueue(10);
  myQueue.enqueue(20);
  myQueue.enqueue(30);
  expect(myQueue.size()).toBe(3);
  expect(myQueue.values()).toEqual([10, 20, 30]);
  expect(myQueue.front()).toBe(10);
  expect(myQueue.rear()).toBe(30);

  expect(myQueue.dequeue()).toBe(10);
  expect(myQueue.size()).toBe(2);
  expect(myQueue.values()).toEqual([20, 30]);

  expect(myQueue.front()).toBe(20);
  expect(myQueue.rear()).toBe(30);

  expect(myQueue.isEmpty()).toBe(false);
  myQueue.clear();
  expect(myQueue.isEmpty()).toBe(true);
  expect(myQueue.size()).toBe(0);
  expect(myQueue.values()).toEqual([]);
});

  