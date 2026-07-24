import express from "express";
import dotenv from "dotenv";
import nodemailer from "nodemailer";

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

// Middleware for parsing JSON bodies
app.use(express.json());

// Handle GET requests to the root URL
app.get("/", (req, res) => {
  res.send("Welcome to the email sending service!");
});

// API route to send email
app.post("/send-email", async (req, res) => {
  const { name, email, phone, subject, message } = req.body;

  // Setup the email data
  const mailOptions = {
    from: process.env.SMTP_USERNAME,
    to: process.env.SMTP_USERNAME, // send to yourself or a fixed email
    subject: `New message from ${name}`,
    text: `Name: ${name}\nEmail: ${email}\nPhone: ${phone}\n\n${message}`,
  };

  try {
    // Create a transporter object
    let transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: process.env.SMTP_PORT,
      secure: process.env.SMTP_SECURE === "true", // true for 465, false for other ports
      auth: {
        user: process.env.SMTP_USERNAME,
        pass: process.env.SMTP_PASSWORD,
      },
    });

    // Send mail with defined transport object
    await transporter.sendMail(mailOptions);
    res.status(200).send("Email sent successfully!");
  } catch (error) {
    console.error("Error sending email:", error);
    res.status(500).send("Failed to send email.");
  }
});

app.listen(port, () => {
  console.log(`server running on port ${port}`);
});
