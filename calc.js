function add(a, b) {
    return a + b;
}

function subtract(a, b) {
    return a - b;
}

function multiply(a, b) {
    return a * b;
}

function divide(a, b) {
    if (b === 0) {
        throw new Error("cant divide by zero");
    }
    return a / b;
}

function power(base, exponent) {
    return Math.pow(base, exponent);
}

function squareRoot(a) {
    if (a < 0) {
        throw new Error("cant calculate square root of a negative number");
    }
    return Math.sqrt(a);
}



