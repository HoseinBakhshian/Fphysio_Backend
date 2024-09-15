const express = require("express");
const router = express.Router();




router.use("/patients", require("./routes/patients"));
router.use("/clinic", require("./routes/clinic"));
router.use("/user", require("./routes/user"));


module.exports = router;




