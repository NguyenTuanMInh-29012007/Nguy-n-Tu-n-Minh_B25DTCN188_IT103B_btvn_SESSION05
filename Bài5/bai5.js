// 1.KHai báo 4 mảng rỗng
let booksId = [];
let booksName = [];
let booksCategory = [];
let inventoryQuantity = [];

// 2.Hỏi người dùng: "Có bao nhiêu loại sách cần nhập thông tin hôm nay? " (số nguyên dương)
let input = prompt("Có bao nhiêu loại sách cần nhập thông tin hôm nay? ");
input = Number(input);;

while(isNaN(input) || input < 1 || !Number.isInteger(input)){
    input = Number(prompt("Số lượng nhập không hợp lệ! Vui lòng nhập lại"));
}

for(let i = 0; i<input ; i++){
    const id = prompt("Nhập mã sách");
    while(booksId.includes(id) || id.trim() === ""){
        id = prompt("Mã sách nhập không hợp lệ! Vui lòng nhập lại");
    }


    let bookChild = prompt("Nhập tên sách");
    while(bookChild.trim() === ""){
        bookChild = prompt("Tên sách không được để trống");
    }

    let type = prompt("Nhập một chuỗi các thể loại: (Lập trình , JavaScipt, Web)");

    let quantity = +prompt("Nhập số lượng tồn kho (>=0)");
    while(isNaN(quantity) || quantity< 1 || !Number.isInteger(quantity)){
        quantity = +prompt("Nhập số lượng không đúng! Vui lòng nhập lại");
    }

    booksId.push(id);
    booksName.push(bookChild);
    booksCategory.push(type);
    inventoryQuantity.push(quantity);
}
//a,
let countLapTrinh = 0;

for(let i = 0; i< booksCategory.length ; i++){
    if(booksCategory[i].toLowerCase() === "lập trình"){
        countLapTrinh++;
    }
}

console.log(`Tổng số sách thuộc thể loại LẬP TRÌNH : ${countLapTrinh}`);

//b,
for(let i = 0 ; i < booksCategory.length ; i++){
    if(booksCategory[i].toLowerCase() === "javascript" && booksCategory[i].toLowerCase() === "web"){
        console.log(`Tất cả các mã sách thuộc cả hai thể loại "JavaScript" và "Web": ${booksId[i]}`);
        
    }else{
        console.log("Không có sách nào thuộc 2 thể loại (JS và web)!");
    }
}

//c,
let minQuantity = 0;
for(let i = 0; i< inventoryQuantity.length ; i++){
    if(inventoryQuantity[i] < inventoryQuantity[minQuantity]){
        minQuantity = i;
    }
}

console.log(`
    Loại sách có số lượng tồn kho thấp nhất:
    Mã sách: ${booksId[minQuantity]}
    Tên sách: ${booksName[minQuantity]}
    Thể loại: ${booksCategory[minQuantity]}
    Tồn kho: ${inventoryQuantity[minQuantity]}`);
