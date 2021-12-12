const help = {
    name: "apod",
    description: "give today's picture",
    admin: false
}
const {SlashCommandBuilder} = require("@discordjs/builders");
let slashCommand = new SlashCommandBuilder()
.setName(help.name)
.setDescription(help.description);
module.exports =  {
    help,
    slashCommand,
    async run(parameters) {
        const {interaction, embed, fetch, language, translate} = parameters;
        const {getCurrentDate} = require("../../functions");
        fetch("https://api.nasa.gov/planetary/apod?hd=true&api_key=0a2s9lzTxwHMsVhLG5RojKd27kGtEkQlWvlOAgDx")
        .then(async (response) => {
            let data = await response.json();
            let description = data.explanation;
            await translate(description, {to: language, from: "en"}).then((result) => embed.setDescription(result.text));
            embed
            .setTitle(`${data.title} | ${data.date}`)
            .setImage(data.url)
            .setURL(data.hdurl)
            interaction.reply({embeds: [embed]});
        });
    }
}