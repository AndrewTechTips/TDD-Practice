const Calculator = require("../src/calculator")

describe("Calculator", () => {

    test("add", () => {
        expect(Calculator.add(1, 1)).toBe(2);
    });

    test("sub", () => {
        expect(Calculator.sub(1, 1)).toBe(0);
    });


    test("mul", () => {
        expect(Calculator.mul(2, 2)).toBe(4);
    });


    test("div", () => {
        expect(Calculator.div(4, 2)).toBe(2);
    });

    test("divide by 0", () => {
        expect(Calculator.div(4, 0)).toBe("Cannot Divide by 0!");
    });
});