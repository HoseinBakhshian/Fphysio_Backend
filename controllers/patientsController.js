let controller = require("./controller");
const Reservation = require("../models/reservation");
const Patient = require("../models/Patient");
const Archive = require("../models/archive");
const Cancelled = require("../models/cancelled");
const Debtor = require("../models/debtor");
const { DateObject } = require("react-multi-date-picker");
const persian = require("react-date-object/calendars/persian");
const persian_fa = require("react-date-object/locales/persian_fa");
const { extractDates } = require("../utility");
require("dotenv").config();

class patientsController extends controller {
  async newPatient(req, res, next) {
    try {
      let patient = await Patient.findOne({ nationalID: req.body.nationalID });

      if (patient) {
        res.json({
          isValid: false,
          mess: "بیماری با این کدملی وجود دارد",
        });
      } else {
        const date = new DateObject({ calendar: persian, locale: persian_fa });

        let newPatient = new Patient({
          nationalID: req.body.nationalID,
          fullName: req.body.fullName,
          phoneNumber: req.body.phoneNumber,
          birthDate: req.body.birthDate,
          assessments: [
            {
              assessor: req.body.assessor,
              assessmentDate: date.format(),
              assessment: req.body.assessment,
            },
          ],
        });
        await newPatient.save();
        res.json({
          isValid: true,
          mess: "بیمار جدید اضافه شد",
        });
      }
    } catch (err) {
      next(err);
    }
  }

  async newReservation(req, res, next) {
    try {
      let patient = await Patient.findOne({ nationalID: req.body.nationalID });

      if (patient) {
        const myArray = req.body.Time.split(":");
        const d = new Date();
        d.setHours(myArray[0]);
        d.setMinutes(myArray[1]);
        const date = new DateObject(d);
        date.convert(persian, persian_fa);

        let newReservation = new Reservation({
          nationalID: req.body.nationalID,
          fullName: patient.fullName,
          phoneNumber: patient.phoneNumber,
          Date: req.body.Date,
          Time: date.format("HH:mm"),
        });
        await newReservation.save();
        res.json({
          isValid: true,
          mess: "نوبت جدید اضافه شد",
        });
      } else {
        res.json({
          isValid: false,
          mess: "بیماری با این مشخصات وجود ندارد",
        });
      }
    } catch (err) {
      next(err);
    }
  }

  async getCurrentReservations(req, res, next) {
    try {
      const date = new DateObject({ calendar: persian, locale: persian_fa });
      let data = await Reservation.find({ Date: date.format() });
      res.json({
        currentReservations: data,
      });
    } catch (err) {
      next(err);
    }
  }

  async getOnePatient(req, res, next) {
    try {
      let patient = await Patient.findOne({ nationalID: req.params.id });

      if (patient) {
        let data = {
          fullName: patient.fullName,
          birthDate: patient.birthDate,
          phoneNumber: patient.phoneNumber,
        };

        res.json({
          isValid: true,
          patient: data,
        });
      } else {
        res.json({
          isValid: false,
          mess: "بیماری با این مشخصات وجود ندارد",
        });
      }
    } catch (err) {
      next(err);
    }
  }

  async getCompletedReservations(req, res, next) {
    let page = req.query.page;
    let limit = req.query.limit;
    let min = req.query.min;
    let max = req.query.max;
    let search = req.query.search;

    const startIndex = (page - 1) * limit;
    const endIndex = page * limit;

    try {
      //if true, we dont have any date filter
      if (min == "" && search == "") {
        let reservation = await Archive.find({});
        let data = reservation.slice(startIndex, endIndex);

        res.json({
          page: parseInt(page),
          pageCount: Math.ceil(reservation.length / limit),
          reservation: data,
        });
      }

      // if true, we have both date and search filter
      else if (min != "" && search != "") {
        let number = /^\d+$/;
        let dates = extractDates(min, max);
        if (number.test(search)) {
          let reservation = await Archive.find({ Date: { $in: dates }, nationalID: search });
          let data = reservation.slice(startIndex, endIndex);

          res.json({
            page: parseInt(page),
            pageCount: Math.ceil(reservation.length / limit),
            reservation: data,
          });
        } else {
          let reservation = await Archive.find({ Date: { $in: dates }, fullName: search });
          let data = reservation.slice(startIndex, endIndex);

          res.json({
            page: parseInt(page),
            pageCount: Math.ceil(reservation.length / limit),
            reservation: data,
          });
        }
      }

      //if true, we have only the search filter
      else if (min == "") {
        let number = /^\d+$/;
        if (number.test(search)) {
          let reservation = await Archive.find({ nationalID: search });
          let data = reservation.slice(startIndex, endIndex);

          res.json({
            page: parseInt(page),
            pageCount: Math.ceil(reservation.length / limit),
            reservation: data,
          });
        } else {
          let reservation = await Archive.find({ fullName: search });
          let data = reservation.slice(startIndex, endIndex);

          res.json({
            page: parseInt(page),
            pageCount: Math.ceil(reservation.length / limit),
            reservation: data,
          });
        }
      }

      //if true, we have only the date filter
      else {
        let dates = extractDates(min, max);
        let reservation = await Archive.find({ Date: { $in: dates } });
        let data = reservation.slice(startIndex, endIndex);

        res.json({
          page: parseInt(page),
          pageCount: Math.ceil(reservation.length / limit),
          reservation: data,
        });
      }
    } catch (err) {
      next(err);
    }
  }

  async getAllReservations(req, res, next) {
    try {
      let limit = req.query.limit;
      let page = req.query.page;
      let min = req.query.min;
      let max = req.query.max;
      let search = req.query.search;

      const startIndex = (page - 1) * limit;
      const endIndex = page * limit;

      //if true, we dont have any date filter
      if (min == "" && search == "") {
        let reservation = await Reservation.find({});
        let data = reservation.slice(startIndex, endIndex);

        res.json({
          page: parseInt(page),
          pageCount: Math.ceil(reservation.length / limit),
          reservation: data,
        });
      }

      // if true, we have both date and search filter
      else if (min != "" && search != "") {
        let number = /^\d+$/;
        let dates = extractDates(min, max);
        if (number.test(search)) {
          let reservation = await Reservation.find({ Date: { $in: dates }, nationalID: search });
          let data = reservation.slice(startIndex, endIndex);

          res.json({
            page: parseInt(page),
            pageCount: Math.ceil(reservation.length / limit),
            reservation: data,
          });
        } else {
          let reservation = await Reservation.find({ Date: { $in: dates }, fullName: search });
          let data = reservation.slice(startIndex, endIndex);

          res.json({
            page: parseInt(page),
            pageCount: Math.ceil(reservation.length / limit),
            reservation: data,
          });
        }
      }

      //if true, we have only the search filter
      else if (min == "") {
        let number = /^\d+$/;
        if (number.test(search)) {
          let reservation = await Reservation.find({ nationalID: search });
          let data = reservation.slice(startIndex, endIndex);

          res.json({
            page: parseInt(page),
            pageCount: Math.ceil(reservation.length / limit),
            reservation: data,
          });
        } else {
          let reservation = await Reservation.find({ fullName: search });
          let data = reservation.slice(startIndex, endIndex);

          res.json({
            page: parseInt(page),
            pageCount: Math.ceil(reservation.length / limit),
            reservation: data,
          });
        }
      }

      //if true, we have only the date filter
      else {
        let dates = extractDates(min, max);
        let reservation = await Reservation.find({ Date: { $in: dates } });
        let data = reservation.slice(startIndex, endIndex);
        res.json({
          page: parseInt(page),
          pageCount: Math.ceil(reservation.length / limit),
          reservation: data,
        });
      }
    } catch (err) {
      next(err);
    }
  }

  async getDebtors(req, res, next) {
    let limit = req.query.limit;
    let page = req.query.page;
    let min = req.query.min;
    let max = req.query.max;
    let search = req.query.search;

    const startIndex = (page - 1) * limit;
    const endIndex = page * limit;

    try {
      //if true, we dont have any date filter
      if (min == "" && search == "") {
        let reservation = await Debtor.find({});
        let data = reservation.slice(startIndex, endIndex);

        res.json({
          page: parseInt(page),
          pageCount: Math.ceil(reservation.length / limit),
          reservation: data,
        });
      }

      // if true, we have both date and search filter
      else if (min != "" && search != "") {
        let number = /^\d+$/;
        let dates = extractDates(min, max);
        if (number.test(search)) {
          let reservation = await Debtor.find({ Date: { $in: dates }, nationalID: search });
          let data = reservation.slice(startIndex, endIndex);

          res.json({
            page: parseInt(page),
            pageCount: Math.ceil(reservation.length / limit),
            reservation: data,
          });
        } else {
          let reservation = await Debtor.find({ Date: { $in: dates }, fullName: search });
          let data = reservation.slice(startIndex, endIndex);

          res.json({
            page: parseInt(page),
            pageCount: Math.ceil(reservation.length / limit),
            reservation: data,
          });
        }
      }

      //if true, we have only the search filter
      else if (min == "") {
        let number = /^\d+$/;
        if (number.test(search)) {
          let reservation = await Debtor.find({ nationalID: search });
          let data = reservation.slice(startIndex, endIndex);

          res.json({
            page: parseInt(page),
            pageCount: Math.ceil(reservation.length / limit),
            reservation: data,
          });
        } else {
          let reservation = await Debtor.find({ fullName: search });
          let data = reservation.slice(startIndex, endIndex);

          res.json({
            page: parseInt(page),
            pageCount: Math.ceil(reservation.length / limit),
            reservation: data,
          });
        }
      }

      //if true, we have only the date filter
      else {
        let dates = extractDates(min, max);
        let reservation = await Debtor.find({ Date: { $in: dates } });
        let data = reservation.slice(startIndex, endIndex);

        res.json({
          page: parseInt(page),
          pageCount: Math.ceil(reservation.length / limit),
          reservation: data,
        });
      }
    } catch (err) {
      next(err);
    }
  }

  async getCancelledReservations(req, res, next) {
    let page = req.query.page;
    let limit = req.query.limit;
    let min = req.query.min;
    let max = req.query.max;
    let search = req.query.search;

    const startIndex = (page - 1) * limit;
    const endIndex = page * limit;

    try {
      //if true, we dont have any date filter
      if (min == "" && search == "") {
        let reservation = await Cancelled.find({});
        let data = reservation.slice(startIndex, endIndex);

        res.status(200).json({
          page: parseInt(page),
          pageCount: Math.ceil(reservation.length / limit),
          reservation: data,
        });
      }

      // if true, we have both date and search filter
      else if (min != "" && search != "") {
        let number = /^\d+$/;
        let dates = extractDates(min, max);
        if (number.test(search)) {
          let reservation = await Cancelled.find({ Date: { $in: dates }, nationalID: search });
          let data = reservation.slice(startIndex, endIndex);

          res.status(200).json({
            page: parseInt(page),
            pageCount: Math.ceil(reservation.length / limit),
            reservation: data,
          });
        } else {
          let reservation = await Cancelled.find({ Date: { $in: dates }, fullName: search });
          let data = reservation.slice(startIndex, endIndex);

          res.status(200).json({
            page: parseInt(page),
            pageCount: Math.ceil(reservation.length / limit),
            reservation: data,
          });
        }
      }

      //if true, we have only the search filter
      else if (min == "") {
        let number = /^\d+$/;
        if (number.test(search)) {
          let reservation = await Cancelled.find({ nationalID: search });
          let data = reservation.slice(startIndex, endIndex);

          res.status(200).json({
            page: parseInt(page),
            pageCount: Math.ceil(reservation.length / limit),
            reservation: data,
          });
        } else {
          let reservation = await Cancelled.find({ fullName: search });
          let data = reservation.slice(startIndex, endIndex);

          res.status(200).json({
            page: parseInt(page),
            pageCount: Math.ceil(reservation.length / limit),
            reservation: data,
          });
        }
      }

      //if true, we have only the date filter
      else {
        let dates = extractDates(min, max);
        let reservation = await Cancelled.find({ Date: { $in: dates } });
        let data = reservation.slice(startIndex, endIndex);

        res.status(200).json({
          page: parseInt(page),
          pageCount: Math.ceil(reservation.length / limit),
          reservation: data,
        });
      }
    } catch (err) {
      next(err);
    }
  }

  async getPatientsFiles(req, res, next) {
    let search = req.query.search;

    try {
      //if true, we dont have any search filter
      if (search == "") {
        let Files = await Patient.find({});
        res.json({
          Files: Files,
        });
      } else {
        let number = /^\d+$/;
        if (number.test(search)) {
          let Files = await Patient.find({ nationalID: search });
          res.json({
            Files: Files,
          });
        } else {
          let Files = await Patient.find({ fullName: search });
          res.json({
            Files: Files,
          });
        }
      }
    } catch (err) {
      next(err);
    }
  }

  async completeReservation(req, res, next) {
    try {
      let reservation = await Reservation.findOne({ _id: req.body.reservationID });

      if (reservation) {
        let data = {
          nationalID: reservation.nationalID,
          fullName: reservation.fullName,
          phoneNumber: reservation.phoneNumber,
          Date: reservation.Date,
          Time: reservation.Time,
          Services: req.body.selectedServices,
          Price: req.body.Price,
          Info: req.body.info,
        };
        if (req.body.isDebtor) {
          let document = new Debtor(data);
          await document.save();
        } else {
          let document = new Archive(data);
          await document.save();
        }
        await Reservation.deleteOne({ _id: req.body.reservationID });

        res.json({
          isValid: true,
          mess: "نوبت به پایان رسید",
        });
      } else {
        res.json({
          isValid: false,
          mess: process.env.NOTFOUND_MESS,
        });
      }
    } catch (err) {
      next(err);
    }
  }

  async cancellReservation(req, res, next) {
    try {
      let reservation = await Reservation.findOne({ _id: req.params.id });

      if (reservation) {
        //another way of adding new document
        await Cancelled.create({
          nationalID: reservation.nationalID,
          fullName: reservation.fullName,
          phoneNumber: reservation.phoneNumber,
          Date: reservation.Date,
          Time: reservation.Time,
        });
        await Reservation.deleteOne({ _id: req.params.id });
        res.json({
          isValid: true,
          mess: "نوبت کنسل شد",
        });
      } else {
        res.json({
          isValid: false,
          mess: process.env.NOTFOUND_MESS,
        });
      }
    } catch (err) {
      next(err);
    }
  }

  async payBill(req, res, next) {
    try {
      let debtor = await Debtor.findOne({ _id: req.params.id });
      var date = new Date();
      let day = date.getDate().toString().padStart(2, "0");
      let month = (date.getMonth() + 1).toString().padStart(2, "0");
      let year = date.getFullYear();
      let today = year + "-" + month + "-" + day;

      if (debtor) {
        // another way of adding new document
        await Archive.create({
          nationalID: debtor.nationalID,
          fullName: debtor.fullName,
          phoneNumber: debtor.phoneNumber,
          Date: debtor.Date,
          Time: debtor.Time,
          Services: debtor.Services,
          Price: debtor.Price,
          paymentDate: today,
          Info: debtor.Info,
        });
        await Debtor.deleteOne({ _id: req.params.id });

        res.json({
          isValid: true,
          mess: "حساب تصویه شد",
        });
      } else {
        res.json({
          isValid: false,
          mess: process.env.NOTFOUND_MESS,
        });
      }
    } catch (err) {
      next(err);
    }
  }

  async deleteReservation(req, res, next) {
    try {
      const isDeleted = await Reservation.deleteOne({ _id: req.params.id });
      if (isDeleted) {
        res.json({
          isDeleted: isDeleted,
          mess: "نوبت حذف شد",
        });
      } else {
        res.status(200).json({
          isDeleted: isDeleted,
          mess: "نوبت حذف نشد",
        });
      }
    } catch (err) {
      next(err);
    }
  }

  async editReservation(req, res, next) {
    try {
      const myArray = req.body.Time.split(":");
      const d = new Date();
      d.setHours(myArray[0]);
      d.setMinutes(myArray[1]);

      const date = new DateObject(d);
      date.convert(persian, persian_fa);

      let Time = date.format("HH:mm");

      let updated = await Reservation.updateOne({ _id: req.params.id }, { Date: req.body.Date, Time: Time });
      if (updated.matchedCount != 0) {
        res.json({
          isValid: true,
          mess: "نوبت  ویرایش شد",
        });
      } else {
        res.json({
          isValid: false,
          mess: process.env.NOTFOUND_MESS,
        });
      }
    } catch (err) {
      next(err);
    }
  }

  async editFile(req, res, next) {
    try {
      let data = {
        nationalID: req.body.nationalID,
        fullName: req.body.fullName,
        phoneNumber: req.body.phoneNumber,
        birthDate: req.body.birthDate,
        assessor: req.body.assessor,
        assessment: req.body.assessment,
      };

      let updated = await Patient.updateOne({ _id: req.params.id }, { ...data });
      if (updated.matchedCount != 0) {
        res.json({
          isValid: true,
          mess: "پرونده بیمار ویرایش شد",
        });
      } else {
        res.json({
          isValid: false,
          mess: process.env.NOTFOUND_MESS,
        });
      }
    } catch (err) {
      next(err);
    }
  }

  async editCompleted_Debtor(req, res, next) {
    try {
      let item;
      if (req.body.fromDebtors) {
        item = await Debtor.findOne({ _id: req.body.itemID });
      } else {
        item = await Archive.findOne({ _id: req.body.itemID });
      }

      if (item) {
        let data = {
          nationalID: item.nationalID,
          fullName: item.fullName,
          phoneNumber: item.phoneNumber,
          Date: item.Date,
          Time: item.Time,
          Services: req.body.selectedServices,
          Price: req.body.Price,
          Info: req.body.info,
        };

        if (req.body.isDebtor) {
          let document = new Debtor(data);
          await document.save();
        } else {
          let document = new Archive(data);
          await document.save();
        }
        res.json({
          isValid: true,
          mess: "نوبت ویرایش شد",
        });

        if (req.body.fromDebtors) {
          await Debtor.deleteOne({ _id: req.body.itemID });
        } else {
          await Archive.deleteOne({ _id: req.body.itemID });
        }
      } else {
        res.json({
          isValid: false,
          mess: process.env.NOTFOUND_MESS,
        });
      }
    } catch (err) {
      next(err);
    }
  }

  async undoCancell(req, res, next) {
    try {
      const date = new DateObject({ calendar: persian, locale: persian_fa });

      let cancelled = await Cancelled.findOne({ _id: req.params.id });
      if (cancelled) {
        if (cancelled.Date <= date.format()) {
          res.json({
            isValid: false,
            mess: "از تاریخ نوبت گذشته است",
          });
        } else {
          let newReservation = new Reservation({
            nationalID: cancelled.nationalID,
            fullName: cancelled.fullName,
            phoneNumber: cancelled.phoneNumber,
            Date: cancelled.Date,
            Time: cancelled.Time,
          });
          await newReservation.save();
          await Cancelled.deleteOne({ _id: req.params.id });
          res.json({
            isValid: true,
            mess: "نوبت کنسلی به رزرو ها بازگشت",
          });
        }
      } else {
        res.json({
          isValid: false,
          mess: process.env.NOTFOUND_MESS,
        });
      }
    } catch (err) {
      next(err);
    }
  }

  async newAssessment(req, res, next) {
    try {
      let patient = await Patient.findOne({ nationalID: req.body.nationalID });
      if (patient) {
        const date = new DateObject({ calendar: persian, locale: persian_fa });

        let data = {
          assessor: req.body.assessor,
          assessmentDate: date.format(),
          assessment: req.body.assessment,
        };
        await Patient.updateOne({ nationalID: req.body.nationalID }, { $push: { assessments: { ...data } } });

        res.json({
          isValid: true,
          mess: "اطلاعات به پرونده بیمار اضافه شد",
        });
      } else {
        res.json({
          isValid: false,
          mess: "بیماری بااین کدملی وجود ندارد",
        });
      }
    } catch (err) {
      next(err);
    }
  }

  async dropAssessment(req, res, next) {
    try {
      let patient = await Patient.findOne({ nationalID: req.params.nationalID });
      if (patient) {
        await Patient.updateOne({ nationalID: req.params.nationalID }, { $pull: { assessments: { _id: req.params.id } } });
        res.json({
          isValid: true,
          mess: "اطلاعات از پرونده بیمار حدف شد",
        });
      } else {
        res.json({
          isValid: false,
          mess: process.env.NOTFOUND_MESS,
        });
      }
    } catch (err) {
      next(err);
    }
  }
}

module.exports = new patientsController();
