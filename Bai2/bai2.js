let arr = [];
let total = 0;
let count = 0;
let input = prompt("Hôm nay có bao nhiêu cuốn sách bị trả muộn? (số nguyên dương)");
input = Number(input);

if (isNaN(input) || input <= 0 || !Number.isInteger(input)) {
    alert("Vui lòng nhập số nguyên dương!");
}else{
    for(let i = 0 ; i< input ; i++){
        let bookName = prompt("Nhap ten cuon sach bi tra muon");
        arr.push(bookName);
        total++;
        if(arr[i].length > 20){
            count++;

            
        }
        console.log(`${i+1}. Sach tra muon ${arr[i]}`);
    }
}

console.log("Tổng số sách bị trả muộn : ", total);
console.log("Sách có ký tự dài hơn 20: ", count);

