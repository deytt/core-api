const Emailer = require('./emailer');
const mailer = Emailer();

const EmailService = () => {
    const sendConfirmationMail = ({ email, name }) => {
        const url = `app.kontainerhub.com?token=aaa`;
        mailer.send({
            to: email,
            subject: "[KontainerHub] Confirm Email",
            template: "account-confirmation.ejs",
            context: { name, url, domain: 'aaaa' },
        });
    };

    return {
        sendConfirmationMail,
    }
}

module.exports = EmailService;
