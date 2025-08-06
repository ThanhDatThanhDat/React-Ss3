function toNumber(value) {
    if (typeof value === 'number') {
        return value;
    }
    var num = Number(value);
    if (isNaN(num)) {
        return null;
    }
    return num;
}
function add(a, b) {
    var numA = toNumber(a);
    var numB = toNumber(b);
    if (numA === null || numB === null) {
        return "Dữ liệu không hợp lệ";
    }
    return numA + numB;
}
function subtract(a, b) {
    var numA = toNumber(a);
    var numB = toNumber(b);
    if (numA === null || numB === null) {
        return "Dữ liệu không hợp lệ";
    }
    return numA - numB;
}
function multiply(a, b) {
    var numA = toNumber(a);
    var numB = toNumber(b);
    if (numA === null || numB === null) {
        return "Dữ liệu không hợp lệ";
    }
    return numA * numB;
}
function divide(a, b) {
    var numA = toNumber(a);
    var numB = toNumber(b);
    if (numA === null || numB === null) {
        return "Dữ liệu không hợp lệ";
    }
    if (numB === 0) {
        return "Không thể chia cho 0";
    }
    return numA / numB;
}
console.log(add("10", 5));
console.log(subtract("abc", 5));
console.log(multiply(3, "4"));
console.log(divide(10, "0"));
