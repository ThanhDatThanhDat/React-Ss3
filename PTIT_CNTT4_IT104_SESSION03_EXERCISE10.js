var input = "hello world apple banana orange pumpkin cucumber";
var longest = "";
var words = input.split(" ");
for (var _i = 0, words_1 = words; _i < words_1.length; _i++) {
    var word = words_1[_i];
    var isUnique = true;
    for (var i = 0; i < word.length; i++) {
        for (var j = i + 1; j < word.length; j++) {
            if (word[i] === word[j]) {
                isUnique = false;
                break;
            }
        }
        if (!isUnique)
            break;
    }
    if (isUnique && word.length > longest.length) {
        longest = word;
    }
}
console.log("Ký tự dài nhất và không có ký tự trùng nhau là: " + longest);
