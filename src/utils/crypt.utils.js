const crypto = require("crypto");

const BASE64_ENCODING = "base64";
const HEX_ENCODING = "hex";
const SHA512_ENCODING = "sha512";
const UTF8_ENCODING = "utf-8";

const crypt = {
    encode: (password) => {
        const salt = crypto.randomBytes(16).toString(HEX_ENCODING);
        const hash = crypto.pbkdf2Sync(password, salt, 10000, 64, SHA512_ENCODING).toString(HEX_ENCODING);
        return { salt, hash };
    },

    validate: (password, salt, hash) => {
        const hashComparable = crypto.pbkdf2Sync(password, salt, 10000, 64, SHA512_ENCODING).toString(HEX_ENCODING);
        return hash === hashComparable;
    },

    toBase64: (str) => {
        return Buffer.from(str).toString(BASE64_ENCODING);
    },

    toText: (base64) => {
        return Buffer.from(base64, BASE64_ENCODING).toString(UTF8_ENCODING);
    },
};

module.exports = crypt;
