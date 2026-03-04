const caesar = require("../src/caesar");


describe('caesar', () => {

  test("Reversing number based on the key", () => {
    expect(caesar("boy is moving",2)).toBe("dqa ku oqxkpi");
  });

})