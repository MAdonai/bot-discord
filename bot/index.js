//requires
const {Client, Collection, MessageEmbed, Intents} = require('discord.js');
const {SlashCommandBuilder} = require("@discordjs/builders");
const {AutoPoster} = require("topgg-autoposter");
const {readdir} = require("fs");
const fetch = require("node-fetch");
const config = require("./config.json");
const mongoose = require("mongoose");
const translate = require("translatte");
const Guild = require("./models/Schemas/Guild.js");
const User = require("./models/Schemas/User.js");

//connect to database
mongoose.connect("mongodb+srv://zarssak:lumpy10oct@index.nslxn.mongodb.net/index?retryWrites=true&w=majority")
.then(() => {
    console.log("connected to database");
});

const client = new Client({
    intents: [
        Intents.FLAGS.GUILD_MESSAGES,
        Intents.FLAGS.GUILD_MEMBERS,
        Intents.FLAGS.GUILDS,
        Intents.FLAGS.GUILD_BANS
    ]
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

//bot login
client.login(config.token);

//bot ready
client.on("ready", async () => {
    //await client.application.commands.set(slashCommandsList);
    client.user.setActivity({
        name: `/help | ${client.guilds.cache.size} guilds`,
        type: "LISTENING"
    });
    console.log("ready");
    AutoPoster(config.autoposterToken, client);
});

//error
client.on("error", async (error) => {
    console.log(error);
})

//messages
client.on("messageCreate", async (message) => {
    if(message.author.bot) return;
    await User.findOne({id: message.author.id}).then(async (user) => {
        let coins = await user.get("coins") + 1;
        let experience = await user.get("experience") + 1;
        let level = await user.get("level");
        if(experience === 20){
            experience = 0;
            level++;
            message.author.send(`You reached level ${level}!`);
        }
        await User.findOneAndUpdate({id: message.author.id}, {coins, experience, level});
    })
    .catch(async () => {
        let user = new User({
            id: message.author.id,
            username: message.author.username,
            discriminator: message.author.discriminator,
            avatarURL: message.author.avatarURL(),
            coins: 0,
            experience: 0,
            level: 0
        });
        await user.save()
    });
})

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
        language,
        User
    }
    await commands.get(interaction.commandName).run(commandArguments).then(async () => {
        console.log(`command ${interaction.commandName} used with success by ${interaction.user.username}#${interaction.user.discriminator}`);
    }).catch((err) => {
        console.error(err);
    });
});