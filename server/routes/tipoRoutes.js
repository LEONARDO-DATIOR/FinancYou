const express = require("express");
const tipoController = require("../controllers/tipoController");

const router = express.Router();

router.get("/", tipoController.list);

module.exports = router;
