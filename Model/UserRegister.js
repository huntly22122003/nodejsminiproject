module.exports = {
    AddUserRegister: function(db, username, password, email, fullname, callback)
    {
        db.query(
      'INSERT INTO users (username,  password, email, fullname) VALUE (?,?,?,?)',
        [username, password,email,fullname],
      callback
    );
    }
}