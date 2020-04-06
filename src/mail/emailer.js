const ejs = require("ejs");
const nodemailer = require("nodemailer");
const logger = require('../services/logger');

const CLOUD_ON_TIME_BASE_TEMPLATE = `${process.cwd()}/src/mail/views/base-template.ejs`;

const emailer = () => {

  const transporterConfig = {
    service: 'gmail',
    auth: {
        user: 'pxkd88@gmail.com',
        pass: 'lrdiwucebjomaaha'
    }
  };

  const transporter = nodemailer.createTransport(transporterConfig);

  const send = async ({ from = 'pxkd88@gmail.com', to, subject, template, context }) => {
    const html = await ejs.renderFile(CLOUD_ON_TIME_BASE_TEMPLATE, { template, context });

    transporter.sendMail({
      from,
      to,
      subject,
      html,
    }).then(info => {
      console.log(`Message sent: ${info.messageId}`)
    }).catch(err => {
        console.error(err);
    });
  };

  return { send };
};

module.exports = emailer;
