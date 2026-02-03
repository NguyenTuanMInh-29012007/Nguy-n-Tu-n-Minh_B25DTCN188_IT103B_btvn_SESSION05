let readerCardIds = [];
let readerNames = [];
let borrowedBookCodes = [];
let overdueDays = [];

let input = +prompt("hôm nay có bao nhiêu bạn đọc bị ghi nhận quá hạn?");
while(isNaN(input) || input< 1 || !Number.isInteger(input)){
    input = +prompt("Số lượng ghi không hợp lệ! Vui lòng nhập lại (Số nguyên dương)");
}

for(let i = 0 ; i< input ; i++){
    let id = prompt("Nhập MÃ THẺ");
    while(id.trim() === "" || readerCardIds.includes(id)){
        id = prompt("Mã số thẻ không hợp lệ! Vui lòng nhập lại mã thẻ");
    }

    let name = prompt("Nhập tên bạn đọc");
    while(name.trim() === ""){
        name = prompt("Không được để trống! Vui lòng nhập lại TÊN");
    }

    let  bookIdBorrow = prompt("Nhập MÃ SÁCH đang mượn (cách nhau bởi dấu phẩy)");

    let dateQuaHan = +prompt("Nhập số ngày quá hạn (>=0)")
    while(isNaN(dateQuaHan) || dateQuaHan < 0 || !Number.isInteger(dateQuaHan)){
        dateQuaHan = +prompt("Số ngày nhập không hợp lệ! Vui lòng nhập lại ");
    }

    readerCardIds.push(id);
    readerNames.push(name);
    borrowedBookCodes.push(bookIdBorrow);
    overdueDays.push(dateQuaHan);
}


//4.a
let count = 0;

for(let i = 0; i< overdueDays.length ; i++){
    if(overdueDays[i] >= 10){
        count++;
    }
}

console.log(`Tổng số bạn đọc có quá hạn >= 10 ngày: ${count}`);

//4.b. EM KHÔGN BIẾT LÀM Ạ.  THẦY CHO EM ĐƯỢC TÌM HIỂU SAU PHẦN NÀY Ạ


//4.c
let maxCount = 0;
for(let i = 0; i< overdueDays.length ; i++){
    if(overdueDays[i] > overdueDays[maxCount]){
        maxCount = i;
    }
}

console.log(`Tên người có số ngày quá hạn cao nhất: ${readerNames[maxCount]}`);

//4.d
let countQuaHan = 0;
for(let i = 0; i<overdueDays.length ; i++){
    if(overdueDays[i] >= 7){
        countQuaHan++;
    }
}

if(countQuaHan === 0){
    console.log("Tình hình trả sách hôm nay khá tốt");
    
}else if(countQuaHan >= 1 || countQuaHan <=4){
    console.log("Cần gửi nhác nhở cho một số bạn đọc!");
    
}else{
    console.log("Tình trạng quá hạn nghiêm trọng! Cần liên hệ ngay!");
    
}

console.log("Danh sách bạn đọc");

for(let i = 0 ; i< readerCardIds.length ; i++){
    console.log(`
    ${i + 1}. Mã thẻ: ${readerCardIds[i]} | Tên: ${readerNames[i]} | Sách đang mượn: ${borrowedBookCodes[i]} | Quá hạn: ${overdueDays[i]} ngày
    `);
}




