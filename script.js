function showResult(type) {
  let a = Number(document.getElementById("a").value);
  let b = Number(document.getElementById("b").value);
  let result = "";

  if (type === "arithmetic") {
    result = `
      + ${a + b}<br>
      - ${a - b}<br>
      * ${a * b}<br>
      / ${b !== 0 ? a / b : "Error"}<br>
      % ${a % b}
    `;
  }

  if (type === "comparison") {
    result = `
      a == b → ${a == b}<br>
      a > b → ${a > b}<br>
      a < b → ${a < b}
    `;
  }

  if (type === "logical") {
    result = `
      (a > 0 && b > 0) → ${a > 0 && b > 0}<br>
      (a > 0 || b > 0) → ${a > 0 || b > 0}<br>
      !(a == b) → ${!(a == b)}
    `;
  }

  document.getElementById("result").innerHTML = result;
}