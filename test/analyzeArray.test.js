const analyzeArray = require("../src/arrayAnalyze");


describe ("Array Analyzer", () => {

    test("Analyze 1 array", () => {
        expect(analyzeArray([1, 8, 3, 4, 2, 6])).toStrictEqual({ average: 4,  min: 1,  max: 8,  lengthh: 6});
    });
});
