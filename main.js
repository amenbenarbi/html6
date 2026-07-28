/* ===== String Manipulation Functions ===== */
 
// Reverse a String
function reverseString(str) {
    return str.split("").reverse().join("");
  }
   
  // Count Characters
  function countCharacters(str) {
    return str.length;
  }
   
  // Capitalize Words
  function capitalizeWords(sentence) {
    return sentence
      .split(" ")
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");
  }
   
  /* ===== Array Functions ===== */
   
  // Find Maximum and Minimum
  function findMax(arr) {
    return Math.max(...arr);
  }
   
  function findMin(arr) {
    return Math.min(...arr);
  }
   
  // Sum of Array
  function sumArray(arr) {
    return arr.reduce((total, num) => total + num, 0);
  }
   
  // Filter Array based on a given condition (callback)
  function filterArray(arr, condition) {
    return arr.filter(condition);
  }
   
  /* ===== Mathematical Functions ===== */
   
  // Factorial
  function factorial(n) {
    if (n < 0) return undefined;
    if (n === 0 || n === 1) return 1;
    return n * factorial(n - 1);
  }
   
  // Prime Number Check
  function isPrime(num) {
    if (num < 2) return false;
    for (let i = 2; i <= Math.sqrt(num); i++) {
      if (num % i === 0) return false;
    }
    return true;
  }
   
  // Fibonacci Sequence
  function fibonacci(terms) {
    const sequence = [];
    for (let i = 0; i < terms; i++) {
      if (i === 0) sequence.push(0);
      else if (i === 1) sequence.push(1);
      else sequence.push(sequence[i - 1] + sequence[i - 2]);
    }
    return sequence;
  }
   
  /* ===== DOM Handlers (connect functions to the HTML page) ===== */
   
  function handleReverse() {
    const value = document.getElementById("reverseInput").value;
    document.getElementById("reverseResult").textContent = reverseString(value);
  }
   
  function handleCount() {
    const value = document.getElementById("countInput").value;
    document.getElementById("countResult").textContent = countCharacters(value);
  }
   
  function handleCapitalize() {
    const value = document.getElementById("capInput").value;
    document.getElementById("capResult").textContent = capitalizeWords(value);
  }
   
  function parseNumberList(str) {
    return str
      .split(",")
      .map(n => parseFloat(n.trim()))
      .filter(n => !isNaN(n));
  }
   
  function handleMinMax() {
    const arr = parseNumberList(document.getElementById("minMaxInput").value);
    document.getElementById("minMaxResult").textContent =
      `Max: ${findMax(arr)} | Min: ${findMin(arr)}`;
  }
   
  function handleSum() {
    const arr = parseNumberList(document.getElementById("sumInput").value);
    document.getElementById("sumResult").textContent = `Sum: ${sumArray(arr)}`;
  }
   
  function handleFilter() {
    const arr = parseNumberList(document.getElementById("filterInput").value);
    const result = filterArray(arr, num => num > 10);
    document.getElementById("filterResult").textContent = `[${result.join(", ")}]`;
  }
   
  function handleFactorial() {
    const value = parseInt(document.getElementById("factInput").value, 10);
    document.getElementById("factResult").textContent = factorial(value);
  }
   
  function handlePrime() {
    const value = parseInt(document.getElementById("primeInput").value, 10);
    document.getElementById("primeResult").textContent = isPrime(value)
      ? `${value} is a prime number`
      : `${value} is not a prime number`;
  }
   
  function handleFibonacci() {
    const value = parseInt(document.getElementById("fiboInput").value, 10);
    document.getElementById("fiboResult").textContent = fibonacci(value).join(", ");
  }