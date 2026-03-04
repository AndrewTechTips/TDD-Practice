const capitalize = require('../src/capitalize')

//We use describe to group the tests in a good looking way, 
//We could also use just test but in the terminal , the header will be "capitalize" and then the 2 tests 
//So for larger projects will be usefull

describe("capitalize", () => {

    // 1 test for a single string
    test("1 string ", () => {
        expect(capitalize("aa")).toBe("Aa");
    });

    // 1 test for multiple strings  
    test("multiple strings", () => {
        expect(capitalize("the cat meows")).toBe("The cat meows")
    });
    
})