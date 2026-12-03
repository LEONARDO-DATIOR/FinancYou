const express = require("express");
const rendaRoutes = require("./routes/rendaRoutes");
const despesaRoutes = require("./routes/despesaRoutes");
const categoriaRoutes = require("./routes/categoriaRoutes");
const tipoRoutes = require("./routes/tipoRoutes");
const gastoPrevistoRoutes = require("./routes/gastoPrevistoRoutes");
const errorHandler = require("./middlewares/errorHandler");

const app = express();

app.use(express.json({ limit: "10kb" }));
app.use("/api/rendas", rendaRoutes);
app.use("/api/despesas", despesaRoutes);
app.use("/api/categorias", categoriaRoutes);
app.use("/api/tipos", tipoRoutes);
app.use("/api/gastos-previstos", gastoPrevistoRoutes);
app.use(errorHandler);

module.exports = app;
