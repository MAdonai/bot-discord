const help = {
    name: "anime",
    description: "give a anime",
    admin: false
}
const {SlashCommandBuilder} = require("@discordjs/builders");
let slashCommand = new SlashCommandBuilder()
.setName(help.name)
.setDescription(help.description)
.addStringOption((builder) => builder.setName("anime").setDescription("anime to search").setRequired(true));
module.exports = {
    help,
    slashCommand,
    async run(parameters) {
        const {interaction, fetch, embed, translate, language} = parameters;
        const anime = interaction.options.getString("anime");
        fetch(`https://jikan1.p.rapidapi.com/search/anime?q=${anime}`, {
            "method": "GET",
            "headers": {
                "x-rapidapi-key": "f740dfd8b0msha4c7ad9cc7e5716p13e558jsn7b763ba83921",
                "x-rapidapi-host": "jikan1.p.rapidapi.com"
            }
        })
        .then(async response => {
            data = await response.json();
            let description = data.results[0].synopsis + `\n${data.results[0].episodes} episodes`;
            description = await translate(description, {from: "en", to: language});
            embed
            .setDescription(description.text)
            .setTitle(data.results[0].title)
            .setURL(data.results[0].url)
            .setThumbnail(data.results[0].image_url)
            interaction.reply({embeds: [embed]});
        })
        .catch(err => {
            console.error(err);
        });
    }
}