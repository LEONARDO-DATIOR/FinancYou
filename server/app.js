const express = require("express");
const rendaRoutes = require("./routes/rendaRoutes");
const errorHandler = require("./middlewares/errorHandler");

const app = express();

app.use(express.json({ limit: "10kb" }));
app.use("/api/rendas", rendaRoutes);
app.use(errorHandler);

module.exports = app;
