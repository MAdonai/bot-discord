const help = {
    name: "balance",
    description: "show your balance",
    admin: false
}
const {SlashCommandBuilder} = require("@discordjs/builders");
let slashCommand = new SlashCommandBuilder()
.setName(help.name)
.setDescription(help.description)
module.exports = {
    help,
    slashCommand,
    async run(parameters) {
        const {interaction, User, embed, translate, language} = parameters;
        await User.findOne({id: interaction.user.id}).then(async (user) => {
            let level = user.get("level")
            let description = `You are level ${level} and you have ${user.get("coins")} coins!`;
            description = await await translate(description, {to: language})
            embed.setDescription(description.text)
            .setThumbnail(user.get("avatarURL"))
            interaction.reply({embeds: [embed]});
        }).catch(async () => {
            let user = new User({
                id: interaction.user.id,
                username: interaction.user.username,
                discriminator: interaction.user.discriminator,
                avatarURL: interaction.user.avatarURL(),
                coins: 0,
                experience: 0,
                level: 0
            });
            await user.save()
            await User.findOne({id: interaction.user.id}).then(async (user) => {
                let level = user.get("level")
                let description = `You are level ${level} and you have ${user.get("coins")} coins!`;
                description = await translate(description, {to: language});
                embed.setDescription(description.text)
                .setThumbnail(user.get("avatarURL"));
                interaction.reply({embeds: [embed]});
            });
        });
    }
}