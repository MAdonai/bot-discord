const help = {
    name: "ping",
    description: "give bot's ping",
    admin: false
}
const {SlashCommandBuilder} = require("../../../index");
let slashCommand = new SlashCommandBuilder()
.setName(help.name)
.setDescription(help.description);
module.exports = {
    slashCommand,
    help,
    async run(parameters){
        const {interaction, client} = parameters;
        interaction.reply(`PONG! \`${client.ws.ping}ms\``);
    }
}