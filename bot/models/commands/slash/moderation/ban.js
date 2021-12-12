const help = {
    name: "ban",
    description: "ban a user",
    admin: true
}
const {SlashCommandBuilder} = require("@discordjs/builders");
let slashCommand = new SlashCommandBuilder()
.setName(help.name)
.setDescription(help.description)
.addUserOption((builder) => builder.setName("user").setDescription("user to ban").setRequired(true))
module.exports = {
    help,
    slashCommand,
    async run(parameters) {
        let {interaction} = parameters;
        if(interaction.memberPermissions.has("BAN_MEMBERS"))
        {
            let user = interaction.options.getUser("user");
            interaction.guild.members.ban(user).then(() => {
                interaction.reply(`${user.username} has been banned`)
            }).catch((err) => {
                console.error(err);
            });
        }
        else{
            interaction.reply("you don't have any permissions");
        }
    }
}