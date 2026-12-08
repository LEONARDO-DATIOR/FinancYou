const express = require("express");
const rendaController = require("../controllers/rendaController");

const router = express.Router();

router.get("/", rendaController.list);
router.post("/", rendaController.create);
router.patch("/:id", rendaController.update);
router.delete("/:id", rendaController.remove);

module.exports = router;
