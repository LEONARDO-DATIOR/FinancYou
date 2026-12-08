const express = require("express");
const despesaController = require("../controllers/despesaController");

const router = express.Router();

router.get("/", despesaController.list);
router.post("/", despesaController.create);
router.patch("/:id", despesaController.update);

module.exports = router;
