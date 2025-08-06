const input = "hello world apple banana orange pumpkin cucumber";

let longest = "";

const words = input.split(" ");

for (const word of words) {
  let isUnique = true;

  for (let i = 0; i < word.length; i++) {
    for (let j = i + 1; j < word.length; j++) {
      if (word[i] === word[j]) {
        isUnique = false;
        break;
      }
    }
    if (!isUnique) break;
  }

  if (isUnique && word.length > longest.length) {
    longest = word;
  }
}

console.log("Ký tự dài nhất và không có ký tự trùng nhau là: " + longest);