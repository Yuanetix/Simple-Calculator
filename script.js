const display = document.getElementById("display");
const buttons = document.querySelectorAll(".btn");

let current = "0";
let previous = null;
let operator = null;
let reset = false;

buttons.forEach((btn) => {
  btn.addEventListener("click", () => handleInput(btn.textContent));
});

function handleInput(value) {
  if (!isNaN(value) || value === ".") {
    inputNumber(value);
  } else if (["+", "−", "×", "÷"].includes(value)) {
    setOperator(value);
  } else if (value === "=") {
    calculate();
  } else if (value === "AC") {
    clearAll();
  } else if (value === "DEL") {
    deleteLast();
  } else if (value === "±") {
    current = (parseFloat(current) * -1).toString();
  }

  updateDisplay();
}

function inputNumber(num) {
  if (reset) {
    current = num;
    reset = false;
  } else {
    if (num === "." && current.includes(".")) return;
    current = current === "0" ? num : current + num;
  }
}

function setOperator(op) {
  if (operator && !reset) calculate();

  previous = current;
  operator = op;
  reset = true;
}

function calculate() {
  if (!operator) return;

  const prev = parseFloat(previous);
  const curr = parseFloat(current);
  let result;

  switch (operator) {
    case "+":
      result = prev + curr;
      break;
    case "−":
      result = prev - curr;
      break;
    case "×":
      result = prev * curr;
      break;
    case "÷":
      result = curr === 0 ? "Error" : prev / curr;
      break;
  }

  current = result.toString();
  operator = null;
  previous = null;
  reset = true;
}

function deleteLast() {
  if (reset) return;

  current = current.length > 1 ? current.slice(0, -1) : "0";
}

function clearAll() {
  current = "0";
  previous = null;
  operator = null;
  reset = false;
}

function updateDisplay() {
  if (operator && !reset) {
    display.textContent = `${previous} ${operator} ${current}`;
  } else if (operator && reset) {
    display.textContent = `${previous} ${operator}`;
  } else {
    display.textContent = current;
  }
}
