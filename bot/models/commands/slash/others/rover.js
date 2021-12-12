const help = {
    name: "rover",
    description: "give rover picture",
    admin: false
}
const {SlashCommandBuilder} = require("@discordjs/builders");
let slashCommand = new SlashCommandBuilder()
.setName(help.name)
.setDescription(help.description);
module.exports = {
    help,
    slashCommand,
    async run(parameters) {
        let {interaction, fetch} = parameters, {getCurrentDate, getRandomInt} = require('../../../functions');
        fetch(`https://api.nasa.gov/mars-photos/api/v1/rovers/curiosity/photos?earth_date=${getCurrentDate()}&api_key=LZqgaQrJQtkRtWQWFeVyr9Rblt6EWs4gWqVWFWCO`)
        .then(async (response) => {
            if(!response.ok || response.status !== 200 || response.statusText !== "OK"){
                interaction.reply("no image");
                return;
            }
            let data = await response.json();
            let image = data.photos.length;
            try
            {
                let number = getRandomInt(image);
                interaction.reply(data.photos[number].img_src);
            }
            catch
            {
                interaction.reply('no image find');
            }
        })
        .catch((err) => {
            console.error(err);
            interaction.reply("no image")
        });
    }
}