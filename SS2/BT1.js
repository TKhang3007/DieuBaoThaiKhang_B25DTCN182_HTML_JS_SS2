let bookName = prompt("Nhập tên sách: ");
let authorName = prompt("Nhập tên tác giả: ");
let bookYear = prompt("Nhập năm xuất bản: ");

// Kiểm tra điều kiện
if (bookYear == new Date().getFullYear()) {
    console.log("Đây là sách mới");
} else if (bookYear < new Date().getFullYear() && bookYear >= new Date().getFullYear()-5) {
    console.log("Đây là sách khá mới");
} else {
    console.log("Đây là sách cũ");
}