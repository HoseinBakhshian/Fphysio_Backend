const express = require("express");
const router = express.Router();
const clinicController = require('../controllers/clinicController');
const {errorHandler}  = require("../utility");



// router.get("/getEmployees", clinicController.getEmployees.bind(clinicController))
// router.put("/deleteEmployee", clinicController.deleteEmployee.bind(clinicController))
// router.put("/setNewEmployee", clinicController.setNewEmployee.bind(clinicController))

router.get("/getServices", clinicController.getServices.bind(clinicController))
router.put("/setNewService", clinicController.setNewService.bind(clinicController))
router.put("/deleteService", clinicController.deleteService.bind(clinicController))


router.use(errorHandler)



module.exports = router