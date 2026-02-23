const cron = require('node-cron')
const sendReport = require('../services/reportService')

cron.schedule('0 */3 * * *', async () => {
  console.log('Running 3-hour habit report...')
  await sendReport()
})