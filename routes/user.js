const express = require("express");
const router = express.Router();
const userController = require("../controllers/userController");
const { errorHandler } = require("../utility");

router.post("/login", userController.login.bind(userController));
router.get("/authCheck", userController.authCheck.bind(userController));
router.post("/newAccount", userController.newAccount.bind(userController));

router.get("/logout", userController.logout.bind(userController));
router.get("/getUsers", userController.getUsers.bind(userController));
router.delete("/deleteUser/:id", userController.deleteUser.bind(userController));

router.use(errorHandler);

module.exports = router;
