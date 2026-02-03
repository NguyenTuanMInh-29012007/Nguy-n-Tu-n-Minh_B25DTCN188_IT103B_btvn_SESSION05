let books = ["Nha Gia Kim", "Dac Nhan Tam", "Tuan Lam Viec 4 Gio"];

//Xây dựng menu cho phép người dùng nhập lại nhiều lần
let choice;

do{
    choice = +prompt(`
        --- THƯ VIỆN KHOA HỌC ---
            1. Xem danh sách
            2. Nhập sách mới
            3. Mượn sách (Xóa)
            4. Sửa tên sác
            5. Sắp xếp kệ
            0. Thoát
    `);

    switch (choice) {
        case 1:
            console.log("=== Danh sách tên cuốn sách =====");
            
            for (let i = 0; i < books.length; i++) {
                console.log(`${i+1}. ${books[i]}`);
            }
            break;
        case 2:
            //Lấy ra tên sách từ người dùng
            const newBookName = prompt("Nhập tên cuốn sách mới");
            
            //Thêm sách mới vào cuối mảng (push)
            books.push(newBookName);

            //In ra thông báo thêm mới thành công
            alert("Đã thêm thành công");
            break;
        case 3:
            //Nhập tên sách cần mượn
            const bookToBorrow = prompt("Nhập tên cuốn sách cần mượn");
            //Tìm kiếm sách (indexOf() hoặc includes())
            const index = books.indexOf(bookToBorrow);
            //ktra đkien
            if(index !== -1){
                //nếu tìm thấy sẽ xóa sách khỏi mảng
                //In thông báo
                alert(`Đã cho mượn sách ${books[index]}`);
                books.splice(index , 1);
            }else{
                //Nếu không sẽ in KHông có sách trong kho
                alert("Không có sách trong kho");
            }
            break;
        case 4:
            //Nhập tên sách cần cập nhập
            const bookToUpdate = prompt("Nhập tên sách cần chỉnh sửa");
            //tìm kiếm sách cần cập nhập
            const bookIndexToUpdate = books.indexOf(bookToUpdate);
            //Kiểm tra điều kiện
            if(bookIndexToUpdate !== -1){
                const newBookToUpdate = prompt("Nhập tên sách mới");
                //Tiến hành gán lại giá trị
                books[bookIndexToUpdate] = newBookToUpdate;
                alert("Cập nhật thành công!");
            }else{
                alert("Không tìm thấy sách");
            }
            //Nếu có , thì nhập tên sách mới và gán lại giá trị dựa vào index

            //Nếu không thì in không tìm thấy tên sách
            break;
        case 5:
            // sử dụng hàm sort()
            books.sort();
            console.log("Mảng sau khi được sắp xếp: ", books);
            
            break;
        case 0:
            alert("Thoát chương trình. Hẹn gặp lại lần sau...");
            break;
        default:
            alert("Lựa chọn không hợp lệ! Vui lòng nhập lại");
            break;
    }
}while(choice !== 0);