const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const schedule = require("node-schedule");
const Clinic = require("./models/clinic");
const User = require("./models/user");
const index = require("./index");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const app = express();
const bcrypt = require("bcrypt");

require("dotenv").config();

const { DateObject } = require("react-multi-date-picker");
const persian = require("react-date-object/calendars/persian");
const persian_fa = require("react-date-object/locales/persian_fa");
const Reservation = require("./models/reservation");

mongoose.connect(process.env.DATABASE_URL);
const db = mongoose.connection;

db.once("open", async () => {
  if ((await Clinic.countDocuments().exec()) > 0) {
    return;
  } else {
    let clinic = new Clinic({
      Service: [],
      employees: [],
    });
    await clinic.save();
  }
});


db.once("open", async () => {
  if ((await User.countDocuments().exec()) > 0) {
    return;
  } else {
    const hashedPassword = await bcrypt.hash("admin", 10);
    let newUser = new User({
      userName: "admin",
      Password: hashedPassword,
      Role: "Admin",
    });
    await newUser.save();
  }
});


app.use(
  cors({
    origin: process.env.CORS_ORIGIN,
    credentials: true,
  })
);
app.use(express.json());
app.use(cookieParser());

// app.use(bodyParser.json());
app.use(express.urlencoded({ extended: true }));

// schedule.scheduleJob("* * 0 * * *", async () => {
//   const date = new DateObject({ calendar: persian, locale: persian_fa });

//   let deleted = await Reservation.deleteMany({ Date: { $lt: date } });
//   console.log(deleted);
// });

app.use("/", index);

const Port = process.env.PORT || 10000;
app.listen(process.env.PORT, () => {
  console.log(`server is running on port ${Port}`);
});
