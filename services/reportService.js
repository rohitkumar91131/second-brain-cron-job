const transporter = require('../config/email')

function generateReport() {
  const completed = 5
  const pending = 2
  const total = completed + pending
  const percentage = total === 0 ? 0 : ((completed / total) * 100).toFixed(2)

  return `
Habit Tracker Report

Completed Tasks: ${completed}
Pending Tasks: ${pending}
Completion Rate: ${percentage}%
`
}

async function sendReport() {
  try {
    const report = generateReport()

    await transporter.sendMail({
      from: process.env.EMAIL,
      to: process.env.RECEIVER_EMAIL,
      subject: 'Habit Tracker Report',
      text: report
    })

    console.log('Report sent at', new Date().toLocaleString())
  } catch (error) {
    console.error('Email error:', error.message)
  }
}

module.exports = sendReport