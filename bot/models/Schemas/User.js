const mongoose = require("mongoose");

const User = mongoose.Schema({
    id: {type: String, required: true},
    username: {type: String, required: true},
    discriminator: {type: String, required: true},
    avatarURL: {type: String, required: true},
    coins: {type: Number, rtequired: false},
    experience: {type: Number, required: false},
    level: {type: Number, required: false}
});

module.exports = mongoose.model("users", User);