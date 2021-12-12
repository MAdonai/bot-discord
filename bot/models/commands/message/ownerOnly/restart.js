const help = {
    name: "restart",
    description: "restart the bot",
    admin: true
}
let process = require("child_process")
module.exports = {
    help,
    async run(parameters) {
        const {message, config} = parameters;
        if(message.author.id === config.owner.id){
            message.channel.send("restarting bot...");
            console.log("restarting bot...");
            process.exec("pm2 restart 0");
        }
    }
}