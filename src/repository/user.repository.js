const UserModel = require('../config/database/structures/models/user.model');
const userModel = UserModel();

const UserRepository = () => {
    const create = async ({
        activated = true,
        confirmed = false,
        email,
        fullName,
        hash,
        registerCode,
        salt,
        timezone,
    }) => {
        const user = await userModel.create({
            registerCode,
            fullName,
            email,
            hash,
            salt,
            activated,
            confirmed,
            timezone,
        })

        return user;
    }

    return {
        create,
    }
}

module.exports = UserRepository;
