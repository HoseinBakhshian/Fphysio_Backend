let controller = require("./controller");
const User = require("../models/user");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const { DateObject } = require("react-multi-date-picker");
const persian = require("react-date-object/calendars/persian");

class userController extends controller {
  async newAccount(req, res, next) {
    try {
      let user = await User.findOne({ userName: req.body.userName });
      if (user) {
        res.json({
          isValid: false,
          mess: "کاربری با این مشخصات قبلا ثبت شده است",
        });
      } else {
        const hashedPassword = await bcrypt.hash(req.body.Password, 10);
        let newUser = new User({
          userName: req.body.userName,
          Password: hashedPassword,
          Role: req.body.Role,
        });
        await newUser.save();
        res.json({
          isValid: true,
          mess: "کاربر جدید اضافه شد",
        });
      }
    } catch (err) {
      next(err);
    }
  }

  async login(req, res, next) {
    try {
      let user = await User.findOne({ userName: req.body.userName });
      if (user) {
        const result = await bcrypt.compare(req.body.Password, user.Password);
        if (result) {
          let id = user._id;
          let role = user.Role;
          let maxage = 1 * 24 * 60 * 60;
          const token = jwt.sign({ id, role }, "jwtkey", { expiresIn: maxage });
          res.cookie("jwt", token, { httpOnly: true,sameSite: 'None',secure:true, maxAge: maxage * 1000 });
          res.json({
            login: true,
            mess: "ورود موفق امیز",
          });
        } else {
          res.json({
            login: false,
            mess: "اطلاعات وارد شده اشتباه است",
          });
        }
      } else {
        res.json({
          login: false,
          mess: "اطلاعات وارد شده اشتباه است",
        });
      }
    } catch (err) {
      next(err);
    }
  }

  async authCheck(req, res, next) {
    try {
      const token = req.cookies.jwt;
      if (token) {
        jwt.verify(req.cookies.jwt, "jwtkey", async (err, decoded) => {
          if (err) {
            res.json({
              authenticated: false,
            });
          } else {
            const date = new DateObject({ calendar: persian });
            let x = date.format("YYYY/MM/DD hh:mm a");

            let user = await User.findOne({ _id: decoded.id });
            await User.updateOne({ _id: decoded.id }, { lastLogIn: x });

            res.json({
              authenticated: true,
              Info: {
                userName: user.userName,
                Role: user.Role,
              },
            });
          }
        });
      } else {
        res.json({
          msg: "ورود ناموفق",
          authenticated: false,
        });
      }
    } catch (err) {
      next(err);
    }
  }

  async logout(req, res, next) {
    try {
      res.cookie("jwt", "", { httpOnly: true,sameSite: 'None',secure:true, maxAge: 1 });
      res.json({
        mess: "از حساب خارج شدید",
        logout: true,
      });
    } catch (err) {
      next(err);
    }
  }

  async getUsers(req, res, next) {
    try {   

      let data = [];
      let users = await User.find({});

      for (let i = 0; i < users.length; i++) {
        if (users[i].Role != "Admin") {
          let x = {
            _id: users[i]._id,
            userName: users[i].userName,
            Role: users[i].Role,
            lastLogIn: users[i].lastLogIn || "*",
          };
          data.push(x);
        }
      }

      res.json({
        Accounts: data,
      });
    } catch (err) {
      next(err);
    }
  }

  async deleteUser(req, res, next) {
    try {
      let isDeleted = await User.deleteOne({ _id: req.params.id });

      if (isDeleted) {
        res.json({
          isDeleted: true,
          mess: "اکانت حذف شد",
        });
      } else {
        res.json({
          isDeleted: false,
          mess: "اکانت حذف نشد",
        });
      }
    } catch (err) {
      next(err);
    }
  }
}
module.exports = new userController();
