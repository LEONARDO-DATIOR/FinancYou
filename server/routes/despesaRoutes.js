const express = require("express");
const despesaController = require("../controllers/despesaController");

const router = express.Router();

router.get("/", despesaController.list);
router.post("/", despesaController.create);
router.patch("/:id", despesaController.update);
router.delete("/:id", despesaController.remove);

module.exports = router;
