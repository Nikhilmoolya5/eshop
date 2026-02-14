import nodemailer from "nodemailer";

export const sendPaymentSuccessEmail = async (userEmail, order) => {
  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: userEmail,
      subject: "Payment Successful - Order Confirmation",
      html: `
        <h2>Thank you for your purchase!</h2>
        <p>Your payment for Order <b>${order._id}</b> was successful.</p>
        <p>Total Amount: ₹${order.totalPrice}</p>
        <p>We will notify you once your order is shipped.</p>
      `,
    };

    await transporter.sendMail(mailOptions);
  } catch (error) {
    console.log("Email error:", error.message);
  }
};
