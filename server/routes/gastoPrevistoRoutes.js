const express = require("express");
const gastoPrevistoController = require("../controllers/gastoPrevistoController");

const router = express.Router();

router.get("/", gastoPrevistoController.list);
router.post("/", gastoPrevistoController.create);
router.patch("/:id", gastoPrevistoController.updateFinalizado);
router.delete("/:id", gastoPrevistoController.remove);

module.exports = router;
