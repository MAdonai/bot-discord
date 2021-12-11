const mongoose = require("mongoose");

const Guild = mongoose.Schema({
    id: {type: String, required: true},
    name: {type: String, required: true},
    memberCount: {type: String, required: true},
    language: {type: String, required: false}
});

module.exports = mongoose.model("guilds", Guild);