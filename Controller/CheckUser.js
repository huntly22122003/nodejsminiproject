const UserModel = require('../Model/UserLogin.js');

module.exports = function checkUser(req, res, db) {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.send('Vui lòng nhập username và password');
  }

  UserModel.findUserByUsernameAndPassword(db, username, password, (err, results) => {
    if (err) return res.status(500).send(err);

    if (results.length > 0) {
      req.session.user = results[0];
      return res.redirect('/dashboard'); // redirect tới route
    } else {
      return res.send('Sai username hoặc password');
    }
  });
};
