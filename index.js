require('dotenv').config()
const transporter = require('./config/email')

async function sendTestEmail() {
  try {
    await transporter.sendMail({
      from: process.env.EMAIL,
      to: process.env.RECEIVER_EMAIL,
      subject: 'Test Habit Report',
      text: 'This is a test email from your habit tracker cron system.'
    })

    console.log('✅ Test email sent successfully')
  } catch (err) {
    console.error('❌ Email failed:', err.message)
  }
}

sendTestEmail()