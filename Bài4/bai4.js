
//Em xin phép được lấy dữ liệu từ đề bài vào trong code để em dễ dàng thực hiện theo các bước hơn ạ

//1.Khai báo 3 mảng rỗng tương ứng.
let booksId = [];
let booksName = [];
let bookStatus = [];

//2.Hỏi người dùng: "Có bao nhiêu cuốn sách cần kiểm tra tình trạng hôm nay? " (số nguyên dương)
let numbers = prompt("Có bao nhiêu cuốn sách cần kiểm tra tình trạng hôm nay?");
numbers = Number(numbers);
while (isNaN(numbers) || numbers < 1 || !Number.isInteger(numbers)) {
    numbers = Number(prompt("Nhập không đúng! Vui lòng nhập số nguyên dương"));
}

// 3.Sử dụng vòng lặp để nhập thông tin ban đầu:
// Nhập mã sách (không để trống)
// Nhập tên sách (không để trống)
// Nhập tình trạng ban đầu (chọn số 1–3): 
// 1 → "Hỏng nhẹ" 
// 2 → "Hỏng nặng" 
// 3 → "Cần sửa gấp"
// Thêm dữ liệu vừa nhập vào 3 mảng 

for(let i = 0; i< numbers ; i++){
    let id = prompt("Nhập mã sách");
    while(id.trim() === ""){
        id = prompt("Không để trống! Vui lòng nhập lại mã sách");
    }

    let bookChild =  prompt("Nhập tên sách");
    while(bookChild.trim() === ""){
        bookChild = prompt("Không để trống! Vui lòng nhập lại tên sách");
    }
    
    let status = Number(prompt(`
        Nhập tình trạng ban đầu (chọn số 1 - 3)
        1. Hỏng nhẹ
        2. Hỏng nặng
        3. Cần sửa gấp`));
    if(status === 1){
        status = "Hỏng nhẹ";
        
    }else if(status === 2){
        status = "Hỏng nặng";
        
    }else if(status === 3){
        status = "Cần sửa gấp";
        
    }else{
        alert("Trạng thái nhập không hợp lệ!");
        console.log("Trạng thái nhập không hợp lệ!");
        status = "";
    }

    booksId.push(id);
    booksName.push(bookChild);
    bookStatus.push(status);
}

//4. Hiển thị danh sách ban đầu
console.log(`Danh sách hiện tại`);

for(let i = 0; i< booksId.length; i++){
    console.log(`
        ${i+1}. ${booksId[i]} - ${booksName[i]} - ${bookStatus[i]}
        `);
    
}

//5. Sau đó vào chế độ chỉnh sửa (Cho đến khi người dùng chọn dừng)
// Hỏi người dùng muốn làm gì:
// 1: Sửa tình trạng một cuốn sách
// 2: Loại bỏ (xóa) một cuốn sách khỏi danh sách
// 0: Kết thúc và in báo cáo cuối
let choice;

do {
    choice = Number(prompt(`
        === Mời bạn lựa chọn chức năng ===
        1. Sửa tình trạng một cuốn sách
        2. Loại bỏ (xóa) một cuốn sách khỏi danh sách
        0. Kết thúc và in báo cáo cuối`));
    
    switch (choice) {
        case 1:
            const inputId = prompt("Nhập mã sách cần chỉnh sửa");

            const indexInputId = booksId.indexOf(inputId);

            if(indexInputId !== -1){
                let newInputStatus = Number(prompt(`
                    Nhập trạng thái sách mới từ (1-5)
                    1. Hỏng nhẹ
                    2. hỏng nặng
                    3. Cần sửa gấp
                    4. Đã sửa xong
                    5. Loại bỏ`));
                
                if(newInputStatus === 1){
                    newInputStatus = "Hỏng nhẹ";
                }else if(newInputStatus === 2){
                    newInputStatus = "Hỏng nặng";
                }else if(newInputStatus === 3){
                    newInputStatus = "Cần sửa gấp";
                }else if(newInputStatus === 4){
                    newInputStatus = "Đã sửa xong";
                }else if(newInputStatus === 5){
                    newInputStatus = "Loại bỏ";
                }else{
                    newInputStatus = "";
                }
                bookStatus[indexInputId] = newInputStatus;
                alert("Cập nhập mã sách thành công");
            }
            break;
        case 2:
            let inputDeleted = prompt("Nhập mã sách cần xóa");
            let indexDeleted = booksId.indexOf(inputDeleted);
            
            if(indexDeleted !== -1){
                booksId.splice(indexDeleted , 1);
                booksName.splice(indexDeleted,1);
                bookStatus.splice(indexDeleted, 1);
                alert("Đã xóa thành công");
            }else{
                alert("Không có mã sách này!");
            }
            break;
        case 0:
            alert("Thoát chương trình. Hẹn gặp lại lần sau...");
            break;
    
        default:
            alert("Lựa chọn không hợp lệ! Vui lòng nhập lại");
            break;
    }
} while (choice !== 0);

for(let i = 0; i < booksId.length; i++){
    console.log(`${i+1}. ${booksId[i]} - ${booksName[i]} - ${bookStatus[i]}`);
}