const nodemailer = require('nodemailer');

// For now, we simulate sending emails to avoid needing real credentials
// In production, configure with SendGrid, Gmail, or AWS SES
const sendEmail = async (to, subject, text) => {
    console.log('--- EMAIL SIMULATION START ---');
    console.log(`To: ${to}`);
    console.log(`Subject: ${subject}`);
    console.log(`Body: ${text}`);
    console.log('--- EMAIL SIMULATION END ---');

    // Create a test account (only needed if we want to actually try capturing emails via Ethereal)
    // const testAccount = await nodemailer.createTestAccount();
    // const transporter = nodemailer.createTransport({
    //     host: "smtp.ethereal.email",
    //     port: 587,
    //     secure: false, 
    //     auth: {
    //         user: testAccount.user, 
    //         pass: testAccount.pass, 
    //     },
    // });

    // For this prototype, we just resolve true.
    return true;
};

module.exports = { sendEmail };
