const appOperations = require('../src/appOperations');

test("multiplication property of zero", ()=> {
    expect(appOperations(5,0)).toBe(0);
}); 

test("addition of 2 numbers", ()=> {
    expect(appOperations(5,5)).toBe(10);
}); 