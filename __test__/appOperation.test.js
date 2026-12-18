const appOperations = require('../src/appOperations');

test("multiplication property of zero", ()=> {
    expect(appOperations.multiply(5,0)).toBe(0);
}); 

test("addition of 2 numbers", ()=> {
    expect(appOperations.add(5,5)).toBe(10);
}); 

test("subtraction of 2 numbers", ()=> {
    expect(appOperations.subtract(15,5)).toBe(10);
}); 

test("divide 2 numbers", ()=> {
    expect(appOperations.divide(15,5)).toBe(3);
}); 