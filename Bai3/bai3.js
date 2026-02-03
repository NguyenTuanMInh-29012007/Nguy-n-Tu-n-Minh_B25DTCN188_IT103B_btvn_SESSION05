let bookId = [];
let booksName = [];
let inventoryQuantity = [];

let total = 0;
let input = prompt("Có bao nhiêu loại sách cần kiểm tra bổ sung hôm nay? (SỐ nguyên dương)");
input = Number(input);
if(isNaN(input) || input < 1 || !Number.isInteger(input)){
    alert("Nhập không đúng số nguyên dương");
}else{
    for(let i=0; i< input ; i++){
        
        let inputBookId = prompt("Nhập mã sách");
        while(inputBookId.trim() === ""){
            inputBookId = prompt("không được để trống");
        }

        let bookName = prompt("Nhập tên sách");
        while(bookName.trim() === ""){
            bookName = prompt("Không được để trống");
        }

        let quantity = prompt("Nhập số lượng tồn kho hiện tại (số nguyên >=0)");
        quantity = Number(quantity);
        while(isNaN(quantity) || quantity < 0 || !Number.isInteger(quantity) ){
            quantity = Number(prompt("Số lượng nhập không hợp lệ"));
        }

        
        bookId.push(inputBookId);
        booksName.push(bookName);
        inventoryQuantity.push(quantity);
    }

    console.log(`Tổng số loại sách đang kiểm tra: ${bookId.length}`);

    let countTonKho = 0;
    for(let i = 0; i < inventoryQuantity.length ; i++){
        if(inventoryQuantity[i] <= 5){
            countTonKho++;
        }
    }
    console.log("Số lượng tồn kho <= 5 bản: ", countTonKho);
    
    for(let i = 0; i< inventoryQuantity.length ; i++){
        if(inventoryQuantity[i] === 0){
            alert("đã hết hàng");
            console.log(`Các mã sách đã hết hàng (0 bản): ${bookId[i]}`);
        }
    }
    
    console.log("Danh sách cần xem xét bổi sung");
    for(let i = 0 ; i< bookId.length; i++){
        console.log(`
            ${i+1}. Mã: ${bookId[i]} - Tên: ${booksName[i]} - Còn: ${inventoryQuantity[i]} bản`);
        
    }
    

    
        
}