
const { Schema } = require("mongoose");

const UserSchema = new Schema({
    fullName: {
        type: String,
        required: true,
    },

    email: {
        type: String,
        required: true,
        unique: true,
    },

    password: {
        type: String,
        required: true,
    },

    balance: {
        type: Number,
        default: 50000,
    },

}, { timestamps: true });

module.exports = { UserSchema };
