# JavaScript Project – `map()` Method

## 📘 Overview
This project demonstrates the use of the **`map()` method** in JavaScript.  
The `map()` method creates a **new array** by applying a function to each element of the original array.  
It is commonly used for **transforming data** such as numbers, strings, and dates.

---

## 🧑‍💻 Examples

### 1. Numbers → Squares & Cubes
```js
const numbers = [1, 2, 3, 4, 5];

const squares = numbers.map(square);
const cubes = numbers.map(cube);

function square(element){ return Math.pow(element, 2); }
function cube(element){ return Math.pow(element, 3); }

console.log(cubes); // [1, 8, 27, 64, 125]
