const express = require("express");
const router = express.Router();
const patientsController = require('../controllers/patientsController');
const {errorHandler}  = require("../utility");



router.get("/getOnePatient/:id", patientsController.getOnePatient.bind(patientsController))
router.get("/getCurrentReservations", patientsController.getCurrentReservations.bind(patientsController))
router.get("/getPatientsFiles", patientsController.getPatientsFiles.bind(patientsController))

router.get("/getAllReservations", patientsController.getAllReservations.bind(patientsController))
router.get("/getCompletedReservations", patientsController.getCompletedReservations.bind(patientsController))
router.get("/getCancelledReservations", patientsController.getCancelledReservations.bind(patientsController))
router.get("/getDebtors", patientsController.getDebtors.bind(patientsController))



router.post("/newReservation", patientsController.newReservation.bind(patientsController))
router.post("/completeReservation", patientsController.completeReservation.bind(patientsController))
router.post("/newPatient", patientsController.newPatient.bind(patientsController))
router.post("/newAssessment", patientsController.newAssessment.bind(patientsController))


router.delete("/cancellReservation/:id", patientsController.cancellReservation.bind(patientsController))
router.delete("/payBill/:id", patientsController.payBill.bind(patientsController))
router.delete("/deleteReservation/:id", patientsController.deleteReservation.bind(patientsController))
router.delete("/undoCancell/:id", patientsController.undoCancell.bind(patientsController))
router.delete("/dropAssessment/:id/:nationalID", patientsController.dropAssessment.bind(patientsController))



router.put("/editReservation/:id", patientsController.editReservation.bind(patientsController))
router.put("/editFile/:id", patientsController.editFile.bind(patientsController))
router.put("/editCompleted_Debtor", patientsController.editCompleted_Debtor.bind(patientsController))


router.use(errorHandler)

module.exports = router
