let bookName = prompt("Tên sách: ");
let borrowerName = prompt("Tên người mượn: ");
let bookCondition = prompt("Tình trạng sách (có sẵn, đã mượn, không có sẵn): ");
let numberOfBorrowingDays = Number(prompt("Số ngày mượn: ")) ;

const borrowedDay = Number(30) ;
const libraryCard = prompt("Thẻ thư viện(có / không)");
// Kiểm tra điều kiện
switch (bookCondition) {
    case "có sẵn":
        if (libraryCard) {
            console.log("Chúc mừng, bạn có thể mượn sách này");
        }
        break;
    case "đã mượn":
        if (numberOfBorrowingDays < borrowedDay) {
            switch (libraryCard) {
                case "có":
                    console.log("Sách đang được mượn, vui lòng đợi đến khi trả lại");
                    break;
                case "không":
                    console.log("Bạn không thể mượn sách nếu không có thẻ thư viện");
                    break;
                default:
                    break;
            }
        }
        break;
    case "không có sẵn":
        console.log("Sách này hiện tại không có sẵn trong thư viện, bạn có thể đăng ký mượn sau");
        break;
    default:
        console.log("Thông tin không hợp lệ, vui lòng nhập lại");
        break;
}