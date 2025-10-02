import jwt from "jsonwebtoken"
import nodemailer from "nodemailer"

export const sendVerificationEmail = async (email,token) => {

    const verificationLink = `/?token=${token}`;

    const transporter = nodemailer.createTransport({
        service:"Gmail",
        auth:{
            user:process.env.SMTP_EMAIL,
            pass:process.env.SMTP_PASSWORD
        }
    });

    const mailOptions = {
        from:process.env.SMTP_EMAIL,
        to:email,
        subject:"Verify Your Email",
        html:`<p>Click the link to verify your email:</p><a href="${verificationLink}">${verificationLink}</a>`
    };

    await transporter.sendMail(mailOptions);
}