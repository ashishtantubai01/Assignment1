const express = require("express");

const app = express();

const postRoutes =
require("./routes/postRoutes");

app.use(express.json());

app.use("/api", postRoutes);

const PORT = 8080;

app.listen(PORT, () => {

    console.log(
        `Server running on port ${PORT}`
    );

});