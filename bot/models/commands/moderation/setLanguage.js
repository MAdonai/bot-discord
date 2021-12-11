const help = {
    name: "setlanguage",
    description: "set language",
    admin: true
}
const {SlashCommandBuilder} = require("@discordjs/builders");
let slashCommand = new SlashCommandBuilder()
.setName(help.name)
.setDescription(help.description)
.addStringOption((option) => 
    option.setName("language")
    .setDescription("language to select")
    .addChoice("french", "fr")
    .addChoice("english", "en")
    .addChoice("español", "es")
    .addChoice("deutch", "de")
)
module.exports = {
    help,
    slashCommand,
    async run(parameters) {
        const {Guild, interaction} = parameters;
        let language = interaction.options.getString("language")
        await Guild.findOne({id: interaction.guildId})
        .then(async (guild) => {
            if(language === guild.get("language")) {
                interaction.reply("language setted on " + language);
                return;
            }
            else{
                await Guild.findOneAndUpdate({id: interaction.guildId}, {language}).then(async (guild) => {
                    interaction.reply("language setted on " + language);
                    return;
                });
            }
        }).catch(async () => {
            let guild = new Guild({
                id: interaction.guildId,
                name: interaction.guild.name,
                memberCount: interaction.guild.memberCount,
                language: language
            });
            await guild.save();
            interaction.reply("language setted on " + language);
            return;
        })
    }
}