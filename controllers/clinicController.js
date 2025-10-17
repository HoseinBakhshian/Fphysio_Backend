let controller = require("./controller");
const Clinic = require("../models/clinic");
const MESSAGES = require("../Messages");

class clinicController extends controller {
  // async setNewEmployee(req, res, next) {
  //   try {
  //     await Clinic.updateOne({}, { $addToSet: { Employees: req.body.newEmployee } });
  //     res.json({
  //       mess: "کارمند جدید اضافه شد",
  //     });
  //   } catch (err) {
  //     next(err);
  //   }
  // }

  //   async deleteEmployee(req, res, next) {
  //   try {
  //     await Clinic.updateOne({}, { $pull: { Employees: req.body.Employee } });
  //     res.json({
  //       mess: "کارمند حذف شد",
  //     });
  //   } catch (err) {
  //     next(err);
  //   }
  // }



  //   async getEmployees(req, res, next) {
  //   try {
  //     let clinic = await Clinic.findOne({});

  //     res.json({
  //       Employees: clinic.Employees,
  //     });
  //   } catch (err) {
  //     next(err);
  //   }
  // }

  async setNewService(req, res, next) {
    try {
      await Clinic.updateOne({}, { $addToSet: { Services: req.body.newService } });
      res.json({
        mess: MESSAGES.SERVICE_ADDED,
      });
    } catch (err) {
      next(err);
    }
  }

  async getServices(req, res, next) {
    try {
      let clinic = await Clinic.findOne({});

      res.json({
        Services: clinic.Services,
      });
    } catch (err) {
      next(err);
    }
  }

  async deleteService(req, res, next) {
    try {
      await Clinic.updateOne({}, { $pull: { Services: req.body.Service } });

      res.json({
        mess: MESSAGES.SERVICE_DELETED,
      });
    } catch (err) {
      next(err);
    }
  }


}
module.exports = new clinicController();
