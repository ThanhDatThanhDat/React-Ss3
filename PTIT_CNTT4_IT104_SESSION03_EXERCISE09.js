function tinh(phepToan) {
    var aText = document.getElementById("input1").value;
    var bText = document.getElementById("input2").value;
    var ketqua = document.getElementById("ketqua");
    var a = Number(aText);
    var b = Number(bText);
    var kq = "";
    if (isNaN(a) || (phepToan !== "!" && isNaN(b))) {
        kq = "Dữ liệu không hợp lệ";
    }
    else {
        switch (phepToan) {
            case '+':
                kq = a + b;
                break;
            case '-':
                kq = a - b;
                break;
            case '*':
                kq = a * b;
                break;
            case '/':
                if (b === 0) {
                    kq = "Không chia được cho 0";
                }
                else {
                    kq = a / b;
                }
                break;
            case '^':
                kq = Math.pow(a, b);
                break;
            case '√':
                if (b === 0) {
                    kq = "Không thể căn bậc 0";
                }
                else {
                    kq = Math.pow(a, 1 / b);
                }
                break;
            case '!':
                if (a < 0 || !Number.isInteger(a)) {
                    kq = "Chỉ tính giai thừa cho số nguyên không âm";
                }
                else {
                    var gt = 1;
                    for (var i = 2; i <= a; i++) {
                        gt *= i;
                    }
                    kq = gt;
                }
                break;
        }
    }
    if (ketqua) {
        ketqua.textContent = kq.toString();
    }
}
