const jwt = require("jsonwebtoken");

const errorHandler = (err, req, res, next) => {
  console.log(err);

  console.log("errorHandler");
  return res.status(400).send("خطا از سمت سرور");
};

const extractDates = (min, max) => {
  try {
    let dates = [];
    var date = new DateObject({
      date: min,
      format: "YYYY/MM/DD",
      calendar: persian,
      locale: persian_fa,
    });

    if (min != max) {
      dates.push(min);
      while (date.toString() != max) {
        date.add(1, "days");
        dates.push(date.toString());
      }
    } else {
      dates.push(min);
    }
    return dates;
  } catch (err) {
    console.log(err);
  }
};



module.exports = {
  errorHandler,
  extractDates,
};
