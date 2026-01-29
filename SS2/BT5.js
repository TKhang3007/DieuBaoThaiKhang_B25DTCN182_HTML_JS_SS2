let bookName = prompt("Tên sách: ");
let bookCondition = prompt("Tình trạng sách (có sẵn hay đã mượn): ");
let yearOfPublication =Number(prompt("Năm xuất bản: "));


const theCurrentYear = new Date().getFullYear();
const numberOfYears = theCurrentYear - yearOfPublication;
// Kiểm tra điều kiện
switch (bookCondition) {
    case "có sẵn":
        if (numberOfYears <= 5) {
            console.log("Sách này mới và có sẵn để mượn");
        } else {
            console.log("Sách này có sẵn nhưng đã lâu năm");
        }
        break;
    case "đã mượn":
        if (numberOfYears <= 10) {
            console.log("Sách này đã mượn nhưng khá mới, có thể mượn lại sau");
        } else {
            console.log("Sách này đã mượn và khá cũ");
        }
        break;
    default:
        break;
}