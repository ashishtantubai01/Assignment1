const deviceModel = require("../models/deviceModel");

const deviceConfigNotification = (req, res) => {

    deviceModel.getChangedDevices((err, results) => {

        if (err) {
            return res.status(500).json({
                success: false,
                message: "Database Error"
            });
        }

        if (results.length === 0) {

            return res.status(200).json({
                success: true,
                message: "No configuration changes detected"
            });
        }

        const notifications = results.map(device => ({
            device_id: device.id,
            device_ip: device.device_ip,
            notification:
                `Configuration changed for ${device.device_details}`
        }));

        res.status(200).json({
            success: true,
            notifications
        });

    });

};

module.exports = {
    deviceConfigNotification
};