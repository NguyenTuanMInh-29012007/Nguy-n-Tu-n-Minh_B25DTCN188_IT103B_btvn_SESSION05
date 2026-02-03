// Cú pháp khai báo mảng
//Quy tắc đặt tên mảng: list+tên_đối_tượng  HOẶC thêm hậu tố (s, es)
//vidu: (listProduct , listUser)
//thêm hậu tố (s, es) : (users, products, numbers, branches);

const numbers = [1 , 2, 3, 4, 5 , 6];
console.log(" Number: " ,numbers);


//Cách lấy chiều dai của mảng
console.log("Độ dài của mảng: ",numbers.length);

//Truy xuất vào phần tử có trong mảng (lấy ptu trong mảng) - theo chỉ số index

console.log("Vị trí nằm ở vị trí số 2: ",numbers[2]);
//-> Cách fix cứng




//Chuyển đổi từ Chuỗi thành mảng 

const str = "Nguyễn Văn Nam An Khánh";

let strArray = str.split(" ");
console.log(strArray);
console.log("Tên trong chuỗi họ và tên: ", strArray[strArray.length - 1]);



//Chuyển đổi từ Mảng thành Chuỗi
const paragraphes = ["xin" , "Chào" , "các" ,"bạn"];
const strConvertToString = paragraphes.join(" ");
console.log("Mảng thành chuỗi : ",strConvertToString);



//Các thao tác cơ bản với mảng (CRUD)
//1. C - Create (Thêm phần tử vào mảng);

//1.1 Thêm ptu vào cuối mảng (push)
const fruits = ["Cam" , "Xoài" ,"Bưởi" , "Mận"];
fruits.push("Đào" , "Chuối" , "Dưa hấu");
console.log("Mảng sau khi Push (thêm ptu vào cuối mảng): ",fruits);


//1.2 Thêm phần tử vào đầu mảng (unshift)
fruits.unshift("cà chua");
console.log("Mảng sau khi thêm vào đầu mảng (unshift): ",fruits);


//1.3 Thêm phần tử vào vị trí bất kì (splice)
fruits.splice(1 ,0, "Sầu riêng");
console.log(fruits);



//2. R - Read (đọc hoặc duyệt mảng);
let total = 0;
for(let i=0; i< fruits.length; i++){
    console.log("fruit = ", fruits[i]);
}


//3. U - Update (sửa)
fruits[1] = "Mít thái";
console.log("Mảng sau khi cập nhật: ",fruits);


//4. D - delete (xóa phần tử)
//4.1 Xóa phần tử ở cuối mảng (pop)
let elementDeletedEnd = fruits.pop();
console.log(fruits);
console.log("Phần tử vừa bị xóa ở cuối mảng: ", elementDeletedEnd);

//4.2 Xóa phần tử ở đầu mảng (shift)
let elementDeletedStart = fruits.shift();
console.log(fruits);
console.log("Phần tử vừa bị xóa ở đầu mảng: ", elementDeletedStart);

//4.3 Xóa phần tử ở 1 vị trí cụ thế (splice)
let newDeleted = fruits.splice(3, 1);
console.log("Mảng sau khi DELETED",fruits);
console.log("Phần tử vừa bị xóa: ",newDeleted);



//5. Sắp xếp
fruits.sort(); //Nó được sắp xếp theo (English)
console.log("Mảng sau khi được sắp xếp: ", fruits);


//6. Tìm kiếm
console.log("Vị trí của Mận trong mảng: ",fruits.indexOf("Mận"));



//BÀI TẬP
//Cho 2 mảng FirtNumber và secondNumbers, nối 2 mảng để tạo mảng mới (concat)
//câu 1: Mảng mới "arr1.concat(arr2)"

// let newString = firtNumber.concat(secondNumber);
// console.log(newString);


//câu 2: Cắt các phần tử trong mảng ddeer trả về 1 mảng mới từ vị trí 0 đến 5
const numberdemos = [1 ,2 , 3 , 4 , 5 , 6 , 7, 8,9  ,10];

//Phân trang (mỗi trang có 5 phần tử)
let page = 1;
let limit = 5;

let start = limit * (page - 1);
let end = limit * page;

//Nếu page = 1; => start = 5 * (1-1) = 0; => end = 5 * 1 = 5
// nếu page = 2 => start = 5 * (2-1) = 5; => end = 5 * 2 = 10

let numberSlices = numberdemos.slice(start, end);
console.log(numberSlices);




