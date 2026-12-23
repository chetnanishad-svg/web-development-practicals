function calculate(operator) {
    let n1 = parseFloat(document.getElementById("num1").value);
    let n2 = parseFloat(document.getElementById("num2").value);
    let res = 0;

    if (isNaN(n1) || isNaN(n2)) {
        document.getElementById("result").innerText = "Result: Please enter both numbers";
        return;
    }

    if (operator === '+') res = n1 + n2;
    else if (operator === '-') res = n1 - n2;
    else if (operator === '*') res = n1 * n2;
    else if (operator === '/') {
        res = n2 !== 0 ? (n1 / n2) : "Cannot divide by zero";
    }

    document.getElementById("result").innerText = "Result: " + res;
}