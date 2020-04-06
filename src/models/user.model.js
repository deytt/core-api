class Users {
    constructor(
        registerCode,
        fullName,
        email,
        confirmed,
        hash,
        salt,
        activated,
        timezone,
        blocked,
        createdAt,
        updatedAt,
    ) {
        this.registerCode = registerCode,
        this.fullName = fullName,
        this.email = email,
        this.confirmed = confirmed,
        this.hash = hash,
        this.salt = salt,
        this.activated = activated,
        this.timezone = timezone,
        this.blocked = blocked,
        this.createdAt = createdAt,
        this.updatedAt = updatedAt
    }

    toJson() {
        return {
            registerCode,
            fullName,
            email,
            confirmed,
            hash,
            salt,
            activated,
            timezone,
            blocked,
            createdAt,
            updatedAt,
        }
    }
}