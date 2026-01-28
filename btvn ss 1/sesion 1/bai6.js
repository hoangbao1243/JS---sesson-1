let bookTitle = prompt (" nhập tên sách:");
let bookId = prompt("  số thứ tự của sách trong thư viện:");
let originalBook = bookTitle
bookTitle = bookTitle.trim().toUpperCase();
let bookCode = `LIB-${bookTitle}-${bookId}`;
console.log(" tên sách gốc :",originalBook);
console.log(" mã sách chuẩn hóa:", bookCode);

