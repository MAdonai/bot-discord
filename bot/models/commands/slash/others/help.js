const help = {
    name: "help",
    description: "help you",
    admin: false
}
const {SlashCommandBuilder} = require("@discordjs/builders");
let slashCommand = new SlashCommandBuilder()
.setName(help.name)
.setDescription(help.description);
module.exports = {
    help,
    slashCommand,
    async run(parameters){
        let {interaction, embed, slashCommands} = parameters;
        embed
        .setTitle("commands List")
        .setDescription(`This is the commands you can use on the guild \`${interaction.guild.name}\`\nuse prefix "/"\n[vote to support :)](https://top.gg/bot/777291601910300752/vote)`)
        slashCommands.forEach((value, key) => {
            if(!value.help.admin){
                embed.addField("/" + key, value.help.description);
            }
            if(interaction.member.permissions.has("ADMINISTRATOR") && value.help.admin){
                embed.addField("/" + key, value.help.description);
            }
        });
        interaction.member.send({embeds: [embed]}).then((message) => {
            interaction.reply(`<@${interaction.member.id}> send in DM!`);
        });
    }
}