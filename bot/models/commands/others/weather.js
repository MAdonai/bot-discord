const help = {
    name: "weather",
    description: "give weather",
    admin: false
}
const {SlashCommandBuilder} = require("../../../index");
let slashCommand = new SlashCommandBuilder()
.setName(help.name)
.setDescription(help.description)
.addStringOption((builder) => builder.setName("city").setDescription("city to search").setRequired(true));
module.exports = {
    help,
    slashCommand,
    async run(parameters) {
        let {client, embed, fetch, interaction} = parameters;
        let city = interaction.options.getString("city");
        fetch(`http://api.weatherapi.com/v1/current.json?q=${city}&key=b4dc37b48ec149d186a201310210103&lang=fr`)
        .then(async (response) => {
            if(!response.ok || response.status !== 200 || response.statusText !== "OK"){
                interaction.reply("incorrect city");
                return;
            }
            const data = await response.json();
            embed
            .setAuthor(client.user.username, client.user.avatarURL())
            .setDescription(`[voir sur google maps](https://www.google.com/maps/@${data.location.lat},${data.location.lon},14z)`)
            .setTitle("weather")
            .addField("localisation:", `ville: ${data.location.name}\npays: ${data.location.country}\nrégion: ${data.location.region}`)
            .addField("conditions:", `${data.current.condition.text}\ntempérature: ${data.current.temp_c}°C\nressenti: ${data.current.feelslike_c}°C\nhumidité: ${data.current.humidity}%\ndirection du vent: ${data.current.wind_degree}°\nvitesse du vent: ${data.current.wind_kph}Km/h\nindice UV: ${data.current.uv}`)
            .setThumbnail("http:" + data.current.condition.icon);
            interaction.reply({embeds: [embed]});
        })
        .catch((err) => {
            interaction.reply("give correct city");
            console.error(err);
        });
    }
}