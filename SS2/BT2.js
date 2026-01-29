let book = prompt("Nhập số lượng sách: ");

// Kiểm tra điều kiện
if (book < 10 && book > 0 ) {
    console.log("Thư viện có ít sách");
} else if (book >= 10 && book <= 20) {
    console.log("Thư viện có số lượng sách vừa đủ");
} else {
    console.log("Thư viện có nhiều sách");
}