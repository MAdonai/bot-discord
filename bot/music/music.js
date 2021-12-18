const help = {
    name: "music",
    description: "music commands",
    admin: false,
    subCommand: {
        play: {
            name: "play",
            description: "play music"
        },
        stop: {
            name: "stop",
            description: "stop the music"
        }
    }
}
const {SlashCommandBuilder, SlashCommandSubcommandBuilder} = require("@discordjs/builders");
let play = new SlashCommandSubcommandBuilder()
.setName(help.subCommand.play.name)
.setDescription(help.subCommand.play.description)
.addStringOption(string => string.setName("name").setDescription("the name of the song").setRequired(true));
play.type = 1;

let stop = new SlashCommandSubcommandBuilder()
.setName(help.subCommand.stop.name)
.setDescription(help.subCommand.stop.description)
stop.type = 1;

let slashCommand = new SlashCommandBuilder()
.setName(help.name)
.setDescription(help.description)
.addSubcommand(play)
.addSubcommand(stop);
module.exports = {
    help,
    slashCommand,
    async run(parameters) {
        const {interaction, music} = parameters;
        if(interaction.options.getSubcommand() === "play"){
            let song = interaction.options.getString("name");
            music.play({
                interaction,
                channel: interaction.member.voice.channel,
                song
            }).then(() => {
                interaction.reply("playing music...");
            }).catch((err) => {
                console.log(err);
                interaction.reply("can't find the music");
            });
        }
        else if(interaction.options.getSubcommand() === "stop"){
            music.stop({interaction});
            interaction.reply("music stopped");
        }
    }
}