const help = {
    name: "cat",
    description: "give random cat picture",
    admin: false
}
const {SlashCommandBuilder} = require("@discordjs/builders");
let slashCommand = new SlashCommandBuilder()
.setName(help.name)
.setDescription(help.description);
module.exports = {
    help,
    slashCommand,
    async run(parameters){
        let {interaction, fetch} = parameters;
        fetch("http://aws.random.cat/meow")
        .then(async (response) => {
            let data = await response.json();
            interaction.reply(data.file);
        })
        .catch((err) => {
            interaction.reply("pas de chat");
            console.error(err);
        });
    }
}