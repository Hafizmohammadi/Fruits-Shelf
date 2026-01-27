let num1 = 8;
let num2 = 3;

document.getElementById("num1-el").textContent = num1;
document.getElementById("num2-el").textContent = num2;

function add() {
  const sum = num1 + num2;
  document.getElementById("sum-el").textContent = "Sum: " + sum;
}

function subtract() {
  const difference = num1 - num2;
  document.getElementById("sum-el").textContent = "Difference: " + difference;
}

function multiply() {
  const product = num1 * num2;
  document.getElementById("sum-el").textContent = "Product: " + product;
}

function divide() {
  const quotient = num1 / num2;
  document.getElementById("sum-el").textContent = "Quotient: " + quotient;
}

document.getElementById("addBtn").addEventListener("click", add);
document.getElementById("subtractBtn").addEventListener("click", subtract);
document.getElementById("multiplyBtn").addEventListener("click", multiply);
document.getElementById("divideBtn").addEventListener("click", divide);
