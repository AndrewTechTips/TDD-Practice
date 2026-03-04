<div align="center">

  <h1>🧪 TDD Practice</h1>

  <p>
    A collection of <strong>5 JavaScript exercises</strong> built with a <strong>Test-Driven Development</strong> mindset.<br />
    Each function is paired with a Jest test suite — written to understand how to think in tests before writing logic.
  </p>

  <p>
    <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript" />
    <img src="https://img.shields.io/badge/Jest-C21325?style=for-the-badge&logo=jest&logoColor=white" alt="Jest" />
    <img src="https://img.shields.io/badge/TDD-✓-brightgreen?style=for-the-badge" alt="TDD" />
    <img src="https://img.shields.io/badge/npm-CB3837?style=for-the-badge&logo=npm&logoColor=white" alt="npm" />
  </p>

</div>

<br />

---

## 🧩 The Exercises

| # | Function | What it does |
|---|----------|-------------|
| 1 | `capitalize` | Uppercases the first letter of a string |
| 2 | `reverseString` | Reverses a string character by character |
| 3 | `calculator` | IIFE module with `add`, `sub`, `mul`, `div` — throws on invalid input, handles division by zero |
| 4 | `analyzeArray` | Returns `min`, `max`, `average`, and `length` of a number array |
| 5 | `caesar` | Shifts each letter by a key value — classic Caesar cipher |

---

## 🧠 Under the Hood

### Test-Driven Workflow
Every function follows the same TDD loop — **write the test first, then make it pass:**

```javascript
// capitalize.test.js
describe("capitalize", () => {
    test("1 string", () => {
        expect(capitalize("aa")).toBe("Aa");
    });

    test("multiple strings", () => {
        expect(capitalize("the cat meows")).toBe("The cat meows");
    });
});
```

### Calculator — IIFE Module Pattern
The calculator is wrapped in an **Immediately Invoked Function Expression**, exposing only a clean public API:

```javascript
const Calculator = (() => {
    function validateNumbers(a, b) {
        if (typeof a !== "number" || isNaN(a))
            throw new Error("Both inputs must be valid numbers");
    }
    // add, sub, mul, div...
    return { add, sub, mul, div };
})();
```

### Caesar Cipher
Shifts each character through a 26-letter dictionary by a given key, wrapping around at the end of the alphabet:

```javascript
if ((j + key) > dictionary.length - 1) {
    s += dictionary[(j + key) - dictionary.length]; // wrap around
}
```

---

## 📁 Project Structure

```
TDD-Practice/
├── src/
│   ├── analyzeArray.js
│   ├── caesar.js
│   ├── calculator.js
│   ├── capitalize.js
│   └── reverseString.js
├── tests/
│   ├── analyzeArray.test.js
│   ├── caesar.test.js
│   ├── calculator.test.js
│   ├── capitalize.test.js
│   └── reverseString.test.js
├── package.json
└── README.md
```

---

## 🚀 Getting Started

1. **Clone the repository:**
    ```bash
    git clone https://github.com/AndrewTechTips/TDD-Practice.git
    cd TDD-Practice
    ```

2. **Install dependencies:**
    ```bash
    npm install
    ```

3. **Run all tests:**
    ```bash
    npm test
    ```

4. **Watch mode** (re-runs on file save):
    ```bash
    npm run watch
    ```

---

## 📬 Contact

* **LinkedIn:** [Andrei Condrea](https://www.linkedin.com/in/andrei-condrea-b32148346)
* **Email:** condrea.andrey777@gmail.com

<p align="center">
  <i>"Make it work, make it right, make it fast." 🟢</i>
</p>