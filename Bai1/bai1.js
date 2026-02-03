

let listBook = [];
let numberBooks;


while(true){
    numberBooks = prompt("Bạn muốn trả bao nhiêu cuốn sách?");
    numberBooks = Number(numberBooks);
    if(numberBooks < 1 || isNaN(numberBooks)){
        alert("Số lượng phải là số nguyên dương!");
    }else{
        alert("Nhập số lượng thành công");
        break;
    }
}

    
    for(let i = 1; i <= numberBooks ; i++){
        let bookName = prompt(`Nhập tên từng cuốn sách thứ ${i}: `);
        listBook.push(bookName);
    }

    console.log(`Tổng số sách đã được trả: ${listBook.length}`);

    console.log(`Tất cả tên sách trong danh sách:`);
    for(let i = 0; i< listBook.length; i++){
        console.log((i + 1) + " " + listBook[i]);
        
    }
    
    
