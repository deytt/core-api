const jwt = require('jsonwebtoken');
const uuid = require('uuid/v1');
const crypt = require('../utils/crypt.utils');
const UserRepository = require('../repository/user.repository');
const userRepository = UserRepository();
const EmailService = require('../mail/mail.service');
const emailService = EmailService();

const UserService = () => {
    const create = async ({ fullName, email, password, }) => {
        if (!fullName) { return { error: 'Missing parameter #user.fullName' } }
        if (!email) { return { error: 'Missing parameter #user.email' } }
        if (!password) { return { error: 'Missing parameter #user.password' } }

        const registerCode = uuid()
        const { salt, hash } = crypt.encode(password);
        const timezone = 'UTC';

        const createdUser = await userRepository.create({ email, fullName, hash, registerCode, salt, timezone });

        if (createdUser) {
            emailService.sendConfirmationMail({ email, name: fullName })
        }

        return createdUser;
    }

    const authenticate = async ({ email, password }) => {
        // api to auth users
    }

    return {
        create,
        authenticate,
    }
}

module.exports = UserService;
