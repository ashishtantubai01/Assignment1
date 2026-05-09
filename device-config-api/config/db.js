const mysql = require("mysql2");

const connection = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "Ashish@2002",
    database: "device_db"
});

connection.connect((err) => {

    if (err) {
        console.log("Database Connection Failed");
    } else {
        console.log("Database Connected");
    }

});

module.exports = connection;