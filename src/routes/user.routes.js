const express = require("express");
const router = express.Router();

const userController = require("../controllers/user.controller");
const validate = require("../middlewares/validate.middleware");

router.get("/", userController.getAll);
router.get("/:id", userController.getDetail);
router.post("/", validate.createUser, userController.create);
router.put("/:id", validate.updateUser, userController.update);
router.delete("/:id", userController.remove);

module.exports = router;
