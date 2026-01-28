let tenSach = prompt(" nhập tên sách:");
let namXuatBan = prompt(" nhập năm xuất bản của sách:");
let namHienTai = prompt(" nhập năm hiện tại:");
namXuatBan = Number(namXuatBan);
namHienTai = Number(namHienTai);
let tuoiSach = namHienTai - namXuatBan;
console.log("Sách: " + tenSach);
console.log("Năm xuất bản: " + namXuatBan);
console.log("Tuổi của sách: " + tuoiSach + " năm");
