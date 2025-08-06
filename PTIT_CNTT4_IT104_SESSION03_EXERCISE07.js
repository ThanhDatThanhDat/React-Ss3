function remove(input) {
    return input.split('').reduce(function (acc, char) {
        if (acc.includes(char)) {
            return acc;
        }
        else {
            return acc + char;
        }
    }, '');
}
var input1 = "banana";
var input2 = "hello world";
console.log(remove(input1));
console.log(remove(input2));
