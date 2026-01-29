let bookName = prompt("Tên sách: ");
let borrowerName = prompt("Tên người mượn: ");
let levelOfPreference =Number(prompt("Mức độ yêu thích: "));

// Kiểm tra điều kiện
switch (levelOfPreference) {
    case 5:
        console.log("Đây là cuốn sách yêu thích của bạn, hãy đọc ngay!");
        break;
    case 4:
        console.log("Đây là cuốn sách yêu thích của bạn, hãy đọc ngay!");
        break;
    case 3:
        console.log("Sách này khá ổn, có thể mượn");
        break;
    case 2:
        console.log("Sách này bạn có thể cân nhắc mượn lại sau");
        break;
    case 1:
        console.log("Sách này bạn có thể cân nhắc mượn lại sau");
        break;
    default:
        console.log("Vui lòng chọn từ 1-5");
        break;
}