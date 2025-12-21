const express = require("express");
const route = express.Router();
const User = require("../models/User");
const { signupSchema } = require("../validation/validation");
const { signinSchema } = require("../validation/validation");
const bcrypt = require("bcryptjs");
const { success, prefault } = require("zod");
const jwt = require("jsonwebtoken");
require("dotenv").config();

route.post("/createuser", async (req, res) => {
  try {
    //zod validation
    const validateData = signupSchema.safeParse(req.body);

    if (!validateData.success) {
      const errors = validateData.error?.errors || [];

      //priority based error
      const emailE = errors.find((e) => e.path[0] === "email");
      const nameE = errors.find((e) => e.path[0] === "name");
      const passwordE = errors.find((e) => e.path[0] === "password");
      const locationE = errors.find((e) => e.path[0] === "location");

      // checks which error
      return res.status(400).json({
        success: false,
        message:
          emailE?.message ||
          nameE?.message ||
          passwordE?.message ||
          locationE?.message,
      });
    }

    //Extract data
    const { name, email, password, location } = validateData.data;

    const existing = await User.findOne({ email });

    if (existing) {
      return res.status(400).json({
        success: false,
        message: "Email already used",
      });
    }

    //Hased password
    const hashedPassword = await bcrypt.hash(password, 10);

    await User.create({
      name,
      password: hashedPassword,
      email,
      location,
    });
    res.json({ success: true, message: "User created succesfully" });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
});

route.post("/loginuser", async (req, res) => {
  try {
    //zod validation
  const parseddata = signinSchema.safeParse(req.body);
  if (!parseddata.success) {
    return res.status(400).json({
      message: "Credentials Incorrect",
      errors: parseddata.error.issues
    })
  }
  //In variable store after validation
  const { email, password } = parseddata.data;

  const user = await User.findOne({
    email: email
  });

  if(!user) {
    return res.status(400).json({
        success: false,
      message : "User not found"
    })
  }
  //hased password compare
  const passwordmatched = await bcrypt.compare(password, user.password);

  if(!passwordmatched) {
    return res.status(403).json({
      success: false,
      message: "Incorrect password"
    })
  }
  //token
  const token = jwt.sign(
    {id: user._id},
    process.env.USER_JWT_SECRETE,
    { expiresIn: "1d"}
  );
  //storing the token in cookie safe
  res.cookie("token", token, {
    httpOnly: true,
    secure: false,
    sameSite: "lax",
    maxAge: 24 * 60 * 60 * 1000
  });

  res.cookie("debugTest", "hello", {
  httpOnly: false
});


  return res.json({
    success: true,
    message: "Logged in succesfully"
  })
  } catch (err) {
    return res.status(500).json({
      message: "Server error",
      error: err.message
    });
  }

})


route.get("/me", (req, res) => {
  const token = req.cookies.token;

  if (!token) {
    return res.json({ loggedIn: false });
  }

  try {
    const decoded = jwt.verify(token, process.env.USER_JWT_SECRETE);
    return res.json({
      loggedIn: true,
      userId: decoded.id
    });
  } catch (err) {
    return res.json({ loggedIn: false });
  }
});

route.post("/logout", (req, res) => {
  res.clearCookie("token");
  return res.json({ success: true });
});


module.exports = {
  route,
};
