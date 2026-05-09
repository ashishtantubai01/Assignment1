const express = require("express");

const app = express();

const deviceRoutes =
require("./routes/deviceRoutes");

app.use(express.json());

app.use("/api", deviceRoutes);

const PORT = 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});