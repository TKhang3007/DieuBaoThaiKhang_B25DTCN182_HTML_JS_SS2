let bookName = prompt("Tên sách: ");
let typeOfBook = prompt("Thể loại sách (Khoa học / Lịch sử / Văn học / Truyện): ");
let bookCondition = prompt("Tình trạng sách (có sẵn hay đã mượn): ");

// Kiểm tra điều kiện
switch (typeOfBook) {
    case "Khoa học":
        switch (bookCondition) {
            case "có sẵn":
            console.log("Sách này có sẵn trong thư viện");
                break;
            case "đã mượn":
            console.log("Sách đã được mượn");
            break;
            default:
            console.log("Sách không có trong thư viện");
                break;
        }
        break;
    case "Lịch sử":
        switch (bookCondition) {
            case "có sẵn":
            console.log("Sách này có sẵn trong thư viện");
                break;
            case "đã mượn":
            console.log("Sách đã được mượn");
            break;
            default:
            console.log("Sách không có trong thư viện");
                break;
        }
        break;
    case "Văn học":
        console.log("Sách này có thể đọc giải trí");
        break;
    case "Truyện":
        console.log("Sách này có thể đọc giải trí");
        break;
    default:
        console.log("Không tìm thấy loại sách");
        break;
}