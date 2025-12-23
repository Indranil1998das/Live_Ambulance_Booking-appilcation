const nodeMiler = require("nodemailer");
const sendEmailToCaptainId = async (userEmail, message) => {
   const transporter = nodeMiler.createTransport({
      service: process.env.SENDEMAIL_SERVICE,
      auth: {
         user: process.env.SENDEMAIL_COMPANY_GAMIL_ID,
         pass: process.env.SENDEMAIL_COMPANY_GAMIL_PASS
      }
   });
   await transporter.sendMail({
      from: process.env.SENDEMAIL_COMPANY_GAMIL_ID,
      to: userEmail,
      subject: "CAPTAIN ACCOUNT",
      text: message
   })
}

module.exports = sendEmailToCaptainId;