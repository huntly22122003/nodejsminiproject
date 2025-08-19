const mysql = require('mysql2');

// Tạo kết nối
const connection = mysql.createConnection({
  host: 'localhost',      // server MySQL (nếu cục bộ thì để localhost)
  user: 'root',           // user MySQL của bạn
  password: '1234', // mật khẩu MySQL (nhập đúng)
  database: 'gameworld'   // database mà bạn muốn kết nối
});

// Kết nối
connection.connect(err => {
  if (err) {
    console.error('Kết nối MySQL thất bại: ' + err.stack);
    return;
  }
  console.log('Kết nối MySQL thành công với id: ' + connection.threadId);
});

module.exports = connection;