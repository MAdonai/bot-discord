const help = {
    name: "set",
    description: "set settings",
    admin: true,
    subcommand: {
        autoRole: {
            name: "autorole",
            description: "set the role than will be given to new members"
        },
        language: {
            name: "language",
            description: "set language"
        },
        welcomeChannel: {
            name: "welcomechannel",
            description: "set the log's channel"
        }
    }
}
const {SlashCommandBuilder, SlashCommandSubcommandBuilder} = require("@discordjs/builders");

//autoROle
let autoRole = new SlashCommandSubcommandBuilder()
.setName(help.subcommand.autoRole.name)
.setDescription(help.subcommand.autoRole.description)
.addRoleOption((role) => role.setName("role").setDescription("the role").setRequired(true));
autoRole.type = 1;

//langauge
let language = new SlashCommandSubcommandBuilder()
.setName(help.subcommand.language.name)
.setDescription(help.subcommand.language.description)
.addStringOption((option) => 
    option.setName("language")
    .setDescription("language to select")
    .setRequired(true)
    .addChoice("french", "fr")
    .addChoice("english", "en")
    .addChoice("español", "es")
    .addChoice("deutch", "de")
);
language.type = 1;

//welcomeChannel
let welcomeChannel = new SlashCommandSubcommandBuilder()
.setName(help.subcommand.welcomeChannel.name)
.setDescription(help.subcommand.welcomeChannel.description)
.addChannelOption((
    option => option.setName("channel")
    .setDescription("channel where the welcomes will spawn")
    .setRequired(true)
));
welcomeChannel.type = 1;

let slashCommand = new SlashCommandBuilder()
.setName(help.name)
.setDescription(help.description)
.addSubcommand(autoRole)
.addSubcommand(language)
.addSubcommand(welcomeChannel)

module.exports = {
    help,
    slashCommand,
    async run(parameters) {
        const {Guild, interaction} = parameters;
        if(interaction.options.getSubcommand() === "autorole")
        {
            if(!interaction.memberPermissions.has("ADMINISTRATOR")) return;
            let role = interaction.options.getRole("role");
            let guild = await Guild.findOne({id: interaction.guildId});
            if(guild === undefined | guild === null){
                let newGuild = new Guild({
                    id: interaction.guildId,
                    name: interaction.guild.name,
                    memberCount: interaction.guild.memberCount,
                    autoRole: JSON.stringify(role)
                });
                await newGuild.save();
                return;
            }
            else{
                Guild.findOneAndUpdate({id: interaction.guildId}, {autoRole: JSON.stringify(role)})
                .then(() => {
                    interaction.reply("autorole updated to the role: " + role.name);
                    return;
                });
            }
        }
        else if(interaction.options.getSubcommand() === "language"){
            let language = interaction.options.getString("language")
            if(interaction.memberPermissions.has("ADMINISTRATOR")){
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
                });
            }
            else{
                interaction.reply("you don't have any permissions");
            }
        }
        else if(interaction.options.getSubcommand() === "welcomechannel"){
            if(interaction.memberPermissions.has("ADMINISTRATOR")){
                let channel = interaction.options.getChannel("channel");
                let guild = await Guild.findOne({id: interaction.guildId});
                if(guild === undefined || guild === null){
                    let newGuild = new Guild({
                        id: interaction.guildId,
                        name: interaction.guild.name,
                        memberCount: interaction.guild.memberCount,
                        welcomeChannel: JSON.stringify(channel)
                    });
                    await newGuild.save();
                    interaction.reply(`channel ${channel.name} added`);
                    return;
                }
                else{
                    Guild.findOneAndUpdate({id: interaction.guildId}, {welcomeChannel: JSON.stringify(channel)})
                    .then(() => {
                        interaction.reply(`welcome Channel updated as ${channel.name}`);
                        return;
                    })
                }
            }
            else{
                interaction.reply("you don't have any permissions");
                return;
            }
        }
    }
}