const help = {
    name: "weather",
    description: "give weather",
    admin: false
}
const {SlashCommandBuilder} = require("@discordjs/builders");
let slashCommand = new SlashCommandBuilder()
.setName(help.name)
.setDescription(help.description)
.addStringOption((builder) => builder.setName("city").setDescription("city to search").setRequired(true));
module.exports = {
    help,
    slashCommand,
    async run(parameters) {
        let {client, embed, fetch, interaction, translate, language} = parameters;
        let city = interaction.options.getString("city");
        fetch(`http://api.weatherapi.com/v1/current.json?q=${city}&key=b4dc37b48ec149d186a201310210103&lang=${language}`)
        .then(async (response) => {
            if(!response.ok || response.status !== 200 || response.statusText !== "OK"){
                interaction.reply("incorrect city");
                return;
            }
            const data = await response.json();
            let localisation = `city: ${data.location.name}\ncountry: ${data.location.country}\nregion: ${data.location.region}`;
            let conditions = `${data.current.condition.text}\ntemperature: ${data.current.temp_c}°C\nhumidity: ${data.current.humidity}%\nwind direction: ${data.current.wind_degree}°\nwind speed: ${data.current.wind_kph}Km/h\nUV indice: ${data.current.uv}`;
            localisation = await translate(localisation, {from: "en", to: language});
            conditions = await translate(conditions, {from: "en", to: language});
            embed
            .setAuthor(client.user.username, client.user.avatarURL())
            .setTitle("weather")
            .addField("localisation", localisation.text)
            .addField("conditions", conditions.text)
            .setDescription(`[show on google maps](https://www.google.com/maps/@${data.location.lat},${data.location.lon},14z)`)
            .setThumbnail("http:" + data.current.condition.icon);
            interaction.reply({embeds: [embed]});
        })
        .catch((err) => {
            interaction.reply("give correct city");
            console.error(err);
        });
    }
}