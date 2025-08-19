//const xinchao = require('/db.js');

module.exports = {
  findUserByUsernameAndPassword: function(db, username, password, callback) {
    db.query(
      'SELECT * FROM users WHERE username = ? AND password = ?',
      [username, password],
      callback
    );
  }
};