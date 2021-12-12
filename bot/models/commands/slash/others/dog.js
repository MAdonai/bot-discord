const help = {
    name: "dog",
    description: "give random dog picture",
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
        fetch("https://random.dog/woof.json")
        .then(async (response) => {
            let data = await response.json();
            interaction.reply(data.url);
        })
        .catch((err) => {
            console.error(err);
            interaction.reply("pas de chien");
        });
    }
}