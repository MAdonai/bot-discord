const help = {
    name: "kick",
    description: "kick a user",
    admin: true
}
const {SlashCommandBuilder} = require("@discordjs/builders");
let slashCommand = new SlashCommandBuilder()
.setName(help.name)
.setDescription(help.description)
.addUserOption((builder) => builder.setName("user").setDescription("user to kick").setRequired(true))
module.exports = {
    help,
    slashCommand,
    async run(parameters) {
        let {interaction} = parameters;
        if(interaction.memberPermissions.has("KICK_MEMBERS"))
        {
            let user = interaction.options.getUser("user");
            interaction.guild.members.kick(user).then(() => {
                interaction.reply(`${user.username} has been kicked`)
            }).catch((err) => {
                console.error(err);
            });
        }
        else{
            interaction.reply("you don't have any permissions");
        }
    }
}