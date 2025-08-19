const UserRegister = require('../Model/UserRegister.js');

module.exports = function CheckRegister(req, res, db) {
  const { username, password, email, fullname } = req.body;

  UserRegister.AddUserRegister(db, username, password, email,fullname, (err, results) => {
    if (err){ req.session.errorCheck = 'Tài khoản tồn tại mời nhập lại!'; return res.redirect('/register');}

    if (results.length != 0) {
      req.session.user = results[0];
      return res.redirect('/login'); // redirect tới route
    } else {
      req.session.errorCheck = 'Tài khoản tồn tại mời nhập lại!'; return res.redirect('/register');
    }
  });
};
