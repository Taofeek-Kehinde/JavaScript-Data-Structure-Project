const set = require('./Set');

test('test that the set is working', () => {
    const mySet = new set();

    mySet.add(10);
    mySet.add(20);
    mySet.add(30);
    mySet.add(40);

    expect(mySet.size()).toBe(4);
    expect(mySet.values()).toEqual([10, 20, 30, 40]);

    mySet.remove(10)
    expect(mySet.has(10)).toBe(false)
    expect(mySet.has(20)).toBe(true)
    
    expect(mySet.size()).toBe(3);
    expect(mySet.values()).toEqual([20, 30, 40]);

    mySet.clear();
    expect(mySet.size()).toBe(0);
    expect(mySet.values()).toEqual([])
})
