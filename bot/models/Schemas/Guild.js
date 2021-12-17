const mongoose = require("mongoose");

const Guild = mongoose.Schema({
    id: {type: String, required: true},
    name: {type: String, required: true},
    memberCount: {type: Number, required: true},
    language: {type: String, required: false},
    welcomeChannel: {type: Object, required: false},
    autoRole: {type: Object, required: false}
});

module.exports = mongoose.model("guilds", Guild);