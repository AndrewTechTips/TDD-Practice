const reverseString = require("../src/reverseString");

describe("Reverse String", () => {

    test("1 String", () => {
        expect(reverseString("aA")).toBe("Aa");
    });

    test("Multiple Strings", () => {
        expect(reverseString("The boy")).toBe("yob eht");
    });
})
