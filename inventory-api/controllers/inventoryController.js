const inventoryModel = require("../models/inventoryModel");

const getInventoryDetails = (req, res) => {

    const { startDate, endDate } = req.query;

    inventoryModel.getInventoryDetails(
        startDate,
        endDate,
        (err, results) => {

            if (err) {
                return res.status(500).json({
                    message: "Database Error"
                });
            }

            res.status(200).json(results);
        }
    );
};

module.exports = {
    getInventoryDetails
};