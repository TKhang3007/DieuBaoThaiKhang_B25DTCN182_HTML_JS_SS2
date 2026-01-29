// Sự khác nhau giữa toán tử so sánh: == và ===
// toan tu so sanh "==": chi so sanh ve mat gia tri, khong quan tam ve kieu du lieu
// toan tu so sanh "===": so sanh ve ca mat gia tri va kieu du lieu

const variable_1 = 10;

const variable_2 = "10";

console.log("Khi so sanh voi ==: ", variable_1 == variable_2);

console.log("Khi so sanh voi ===: ", variable_1 === variable_2);

console.log("khi kiem tra voi !=: ", variable_1 != variable_2);

console.log("khi kiem tra voi !==: ", variable_1 !== variable_2);

// cau lenh dieu kien
// 1. Neu co mot dieu kien
const myAge = 18;
if (myAge >= 18) {
    console.log("Du tuoi lai xe!");
}

// 2.Neu co hai dieu kien

if (myAge >= 18) {
    console.log("Du tuoi lai xe!");
} else {
    console.log("Chua du tuoi lai xe!");
}

// tren 2 dieu kien
if (myAge >= 18) {
    console.log("Du tuoi lai xe!");
} else if (myAge < 18) {
    console.log("Chua du tuoi lai xe");
} else {
    console.log("!");
}

// Khi nao nen dung if - else if - else; Khi dieu kien "Nam trong khoang"
// Cau lenh swith - case: dung toan tu so sanh ===

const day = 2;
switch (day) {
    case 2:
        console.log("Thu 2");
        break;
    case 3:
        console.log("Thu 3");
        break;
    case 4:
        console.log("Thu 4");
        break;
    case 5:
        console.log("Thu 5");
        break;
    case 6:
        console.log("Thu 6");
        break;
    case 7:
        console.log("Thu 7");
        break;
    case 8:
        console.log("Chu nhat");
        break;

    default:
        console.log("Khong hop le");
        break;
}