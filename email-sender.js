require("dotenv").config();
//Import nodemailer
const nodemailer = require("nodemailer");

//Create transporter (use Gmail for example)
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

let mailOptions = {
  from: process.env.EMAIL_USER,
  to: process.env.EMAIL_USER,
  subject: "Hello Node.js",
  text: "Hi, this is a test email from Anu",
};

transporter.sendMail(mailOptions, (error, info) => {
  if (error) {
    console.log("❌ Error occurred:", error);
  } else {
    console.log("✅ Email sent successfully:", info.response);
  }
});
