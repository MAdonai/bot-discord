const help = {
    name: "meme",
    description: "give meme",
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
        fetch("https://meme-api.herokuapp.com/gimme")
        .then(async (response) => {
            let data = await response.json();
            interaction.reply(data.url);
        })
        .catch(async (err) => {
            console.error(err);
            interaction.reply("no meme");
        });
    }
}