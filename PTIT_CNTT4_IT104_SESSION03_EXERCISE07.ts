function remove(input: string): string {
    return input.split('').reduce((acc, char) => {
        if (acc.includes(char)) {
            return acc;
        } else {
            return acc + char;
        }
    }, '');
}

const input1 = "banana";
const input2 = "hello world";

console.log(remove(input1)); 
console.log(remove(input2)); 