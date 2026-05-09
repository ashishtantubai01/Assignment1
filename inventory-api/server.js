const express = require("express");

const app = express();

const inventoryRoutes = require("./routes/inventoryRoutes");

app.use(express.json());

app.use("/api", inventoryRoutes);

const PORT = 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});