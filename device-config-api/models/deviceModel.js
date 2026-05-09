const db = require("../config/db");

const getChangedDevices = (callback) => {

    const query = `
        SELECT *
        FROM Devices
        WHERE config_changed = true
    `;

    db.query(query, callback);
};

module.exports = {
    getChangedDevices
};