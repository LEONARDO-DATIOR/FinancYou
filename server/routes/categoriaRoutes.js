const express = require("express");
const categoriaController = require("../controllers/categoriaController");

const router = express.Router();

router.get("/", categoriaController.list);
router.post("/", categoriaController.create);

module.exports = router;
