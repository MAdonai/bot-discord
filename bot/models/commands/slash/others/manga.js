const help = {
    name: "manga",
    description: "give a manga",
    admin: false
}
const {SlashCommandBuilder} = require("@discordjs/builders");
let slashCommand = new SlashCommandBuilder()
.setName(help.name)
.setDescription(help.description)
.addStringOption((builder) => builder.setName("manga").setDescription("manga to search").setRequired(true))
module.exports = {
    help,
    slashCommand,
    async run(parameters) {
        const {interaction, fetch, embed, language, translate} = parameters;
        const manga = interaction.options.getString("manga");
        fetch(`https://jikan1.p.rapidapi.com/search/manga?q=${manga}`, {
            "method": "GET",
            "headers": {
                "x-rapidapi-key": "f740dfd8b0msha4c7ad9cc7e5716p13e558jsn7b763ba83921",
                "x-rapidapi-host": "jikan1.p.rapidapi.com"
            }
        })
        .then(async response => {
            data = await response.json();
            let description = data.results[0].synopsis + `\n${data.results[0].episodes} episodes`;
            description = await translate(description, {to: language, from: "en"});
            embed
            .setTitle(data.results[0].title)
            .setDescription(description.text)
            .setURL(data.results[0].url)
            .setThumbnail(data.results[0].image_url)
            interaction.reply({embeds: [embed]});
        })
        .catch(err => {
            console.error(err);
        });
    }
}