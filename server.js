const express = require('express');
const path = require('path');
const app = express();
const PORT = 3030;
const db = require('./db.js');
const checkUser = require('./Controller/CheckUser.js');
const session = require('express-session');
const CheckRegister = require('./Controller/CheckRegster.js');

app.use(session({
  secret: 'secret_key',    // thay bằng chuỗi ngẫu nhiên
  resave: false,
  saveUninitialized: true
}));
// Middleware để parse body
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
// Cấu hình template engine EJS
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'View'));

// Phục vụ file tĩnh (CSS, JS) từ thư mục View
app.use(express.static(path.join(__dirname, 'View')));

// Route trả dữ liệu database
app.get('/db', (req, res) => {
  db.query('SELECT * FROM users', (err, results) => {
    if (err) return res.status(500).send(err);
    res.json('1');
  });
}); // đoạn code nhằm kiểm tra sql đã kết nối với server chưa nếu rồi thì sẽ trả 1, nếu lỗi thì sẽ return error.
// Route trang web HTML
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'View', 'index.html'));
});

app.get('/about', (req, res) => {
  res.sendFile(path.join(__dirname, 'View', 'about.html'));
});

app.get('/contact', (req, res) => {
  res.sendFile(path.join(__dirname, 'View', 'contact.html'));
});

// Route trang web EJS
app.get('/login', (req, res) => {
  res.render('login.ejs'); // Express tự thêm .ejs
});
app.get('/register', (req,res) =>
{
   const error = req.session.errorCheck;
  req.session.errorCheck = null; // clear sau khi đọc
  res.render('register.ejs', {error});
});
app.post('/register', (req,res) =>
{
  CheckRegister(req,res,db);
}
);
app.post('/login', (req, res) => {
  checkUser(req, res, db); // gọi module checkUser
});
app.get('/dashboard', (req, res) => {
  const user = req.session.user;
  if (!user) {
    return res.redirect('/login'); // nếu chưa login, quay về login
  }
  res.render('dashboard.ejs', { user: req.session.user });
});


// Lắng nghe server
app.listen(PORT, () => {
  console.log(`Server chạy tại http://localhost:${PORT}`);
});
