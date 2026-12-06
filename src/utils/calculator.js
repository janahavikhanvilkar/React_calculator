/**
 * Computes the arithmetic result for two numeric strings and an operator.
 * Uses explicit if/else branches instead of eval and handles division by zero.
 */
export function computeResult(numStr1, numStr2, op) {
  const num1 = parseFloat(numStr1);
  const num2 = parseFloat(numStr2);

  if (Number.isNaN(num1) || Number.isNaN(num2)) {
    return "0";
  }

  let result = 0;

  if (op === "+") {
    result = num1 + num2;
  } else if (op === "-") {
    result = num1 - num2;
  } else if (op === "×" || op === "*") {
    result = num1 * num2;
  } else if (op === "÷" || op === "/") {
    if (num2 === 0) {
      return "Cannot divide by 0";
    }
    result = num1 / num2;
  } else {
    return String(num2);
  }

  if (!Number.isFinite(result)) {
    return "Cannot divide by 0";
  }

  const formatted = Math.abs(result) < 1e15 ? parseFloat(result.toFixed(10)) : result;
  if (formatted === 0) {
    return "0";
  }

  return String(formatted);
}
