const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASSWORD,
  },
});

async function sendEmail(name, email, subject, message) {
  const mailOptions = {
    from: process.env.EMAIL_USER,
    to: process.env.EMAIL_USER,
    subject: `New Portfolio Message: ${subject}`,
    text: `
Name: ${name}
Email: ${email}

Message:
${message}
    `,
  };

  await transporter.sendMail(mailOptions);
}

module.exports = sendEmail;
