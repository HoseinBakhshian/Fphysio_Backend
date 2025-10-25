const { DateObject } = require("react-multi-date-picker");

const errorHandler = (err, req, res, next) => {
  console.log("Error in errorHandler");
  console.log(err);
  return res.status(400).send("Server side Error");
};

const extractDates = (min, max) => {
  try {
    let dates = [];
    var date = new DateObject({
      date: min,
      format: "YYYY/MM/DD",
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
