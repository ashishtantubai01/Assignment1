const db = require("../config/db");

const getInventoryDetails = (startDate, endDate, callback) => {

    const query = `
        SELECT 
            Inventory.id,
            Inventory.purchase_dt,
            Inventory.cost,
            InventoryDetails.inventory_details

        FROM Inventory

        JOIN InventoryDetails
        ON Inventory.id = InventoryDetails.inventory_id

        WHERE purchase_dt BETWEEN ? AND ?
    `;

    db.query(query, [startDate, endDate], callback);
};

module.exports = {
    getInventoryDetails
};