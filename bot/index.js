//requires
const {Client, Collection, MessageEmbed} = require('discord.js');
const {SlashCommandBuilder} = require("@discordjs/builders");
const {AutoPoster} = require("topgg-autoposter");
const {readdir} = require("fs");
const fetch = require("node-fetch");
const config = require("./config.json");
const mongoose = require("mongoose");
const Guild = require("./models/Schemas/Guild.js");
const translate = require("translatte");

mongoose.connect("mongodb+srv://zarssak:lumpy10oct@index.nslxn.mongodb.net/index?retryWrites=true&w=majority")
.then(() => {
    console.log("connected to database");
});

//commands
module.exports = {
    SlashCommandBuilder
}
const commands = new Collection();
let slashCommandsList = new Array();
readdir(path = `${__dirname}/models/commands/`, (err, dirs) => dirs.forEach((dir) => {
    if(err) console.error(err);
    readdir(path + dir, (err, files) => files.forEach((file) => {
        if(err) console.error(err);
        else{
            let command = require(`${path}${dir}/${file}`);
            commands.set(command.help.name, command);
            slashCommandsList.push(command.slashCommand);
        }
    }));
}));

const client = new Client({
    intents: [
        "GUILDS",
        "GUILD_MESSAGES",
        "GUILD_MEMBERS",
        "GUILD_VOICE_STATES"
    ]
});

//bot login
client.login(config.token);

//bot ready
client.on("ready", async () => {
    //await client.application.commands.set(slashCommandsList);
    let memberCount = 0;
    client.guilds.cache.forEach(async (guild) => {
        memberCount += guild.memberCount;
    });
    client.user.setActivity({
        name: `/help | ${memberCount} users | ${client.guilds.cache.size} guilds`,
        type: "LISTENING"
    });
    console.log("ready");
    AutoPoster(config.autoposterToken, client);
});

//interactions
client.on("interactionCreate", async (interaction) => {
    if(!interaction.isCommand() && !commands.has(interaction.commandName) || !interaction.inGuild) return;
    let language;
    await Guild.findOne({id: interaction.guildId}).then((guild) => language = guild.get("language"));
    let embed = new MessageEmbed()
    .setColor("RANDOM")
    .setTimestamp()
    .setFooter(`© ${client.user.username}`, client.user.avatarURL());
    let commandArguments = {
        config,
        client,
        interaction,
        embed,
        commands,
        fetch,
        Guild,
        translate,
        language
    }
    await commands.get(interaction.commandName).run(commandArguments).then(async () => {
        console.log(`command ${interaction.commandName} used with success by ${interaction.user.username}#${interaction.user.discriminator}`);
    }).catch((err) => {
        console.error(err);
    });
});