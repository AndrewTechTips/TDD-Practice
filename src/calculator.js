const Calculator = ( () => {

    function validateNumbers (a, b) {
        if ( typeof a !== "number" || typeof b !== "number" || isNaN(a) || isNaN(b)) {
            throw new Error ("Both inputs must be valid numbers");
        }
    }

    function add (a, b) {
        validateNumbers(a, b);
        return a + b;
    }

    function sub (a, b) {
        validateNumbers(a, b);
        return a - b;
    }

    function mul (a, b) {
        validateNumbers(a, b);
        return a * b;
    }

    function div (a, b) {
        validateNumbers(a, b);
        if(b === 0) 
            return "Cannot Divide by 0!"

        return a / b;
    }

    return {
        add, 
        sub,
        mul,
        div
    };

})();

module.exports = Calculator