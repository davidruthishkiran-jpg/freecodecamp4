export function evaluateExpression(expr) {
  // Normalize consecutive operators
  expr = expr.replace(/([+\-*/]){2,}/g, (match) => {
    // If the last operator is "-", keep just "-"
    if (match.endsWith("-")) return "-";
    // Otherwise, keep only the last operator
    return match.slice(-1);
  });

  try {
    const result = Function(`return (${expr})`)();
    return parseFloat(result.toFixed(10)); // precision
  } catch {
    return 0;
  }
}
