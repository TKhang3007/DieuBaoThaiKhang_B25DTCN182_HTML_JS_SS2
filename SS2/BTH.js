const nameUser = prompt("Nhập tên người dùng:");
let role = prompt("Nhập vai trò(admin / student / guest):");
const balance = prompt("Nhập vào số dư:");
const status = prompt("Nhập vào trạng thái:");
const expirationDate = prompt("Nhập vào số ngày quá hạn trả sách:");
let messageRole = "";
let loanResult = "";
let situation = "";
let fine = "";
switch (role) {
    case "admin":
        console.log("Chào Admin, bạn có toàn quyền hệ thống");
        messageRole = "Chào Admin, bạn có toàn quyền hệ thống";
        loanResult = "Được mượn";
        situation = "";
        fine = "";
        break;
    case "student":
        console.log("Chào sinh viên, bạn có thể mượn sách");
        messageRole = "Chào sinh viên, bạn có thể mượn sách";
        if (nameUser && balance > 0 && status) {
        console.log("được phép mượn sách");
        loanResult = "được phép mượn sách";
        if (expirationDate <= 0) {
            console.log("Cảm ơn bạn đã trả đúng hạn");
            situation = "Cảm ơn bạn đã trả đúng hạn";
        } else if (expirationDate >= 1 && expirationDate <= 5) {
            console.log("Số tiền phạt: ", expirationDate * 5000);
        } else if (expirationDate >= 6 && expirationDate <= 10) {
            console.log("Số tiền phạt: ", expirationDate * 10000);
        } else {
            console.log("Số tiền phạt: ", 200000);
            console.log("TÀI KHOẢN BỊ KHÓA");
        }
            
        }else{
            if (!nameUser) {
                console.log("yêu cầu bị từ chối.lý do: Tên đang bị để trống");
            }else if(balance <= 0){
                console.log("Yêu cầu bị từ chối.Lý do: Số dư không đủ");   
            }else if(!status){
                console.log("Yêu cầu bị từ chối.Lý do: thẻ bị khóa");
            }else{
                console.log("không dõ lý do");   
            }
        }
         break;
    case "guest":
        console.log("Chào khách, bạn chỉ có thể đọc tại chỗ");
        messageRole = "Chào khách, bạn chỉ có thể đọc tại chỗ";
        loanResult = "Không được mượn";
        break;
    default:
        console.log("Lỗi: Vai trò không hợp lệ!");
        break;
    }
    console.log(`
    --- HỆ THỐNG MƯỢN TRẢ ---
    Người dùng: ${nameUser}
    Quyền hạn: ${messageRole}
    Kết quả mượn: ${loanResult}
    Tình trạng trả sách: ${situation}
    Tiền phạt: 70000 VNĐ
`);