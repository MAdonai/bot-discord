//requires
const {Client, Collection, MessageEmbed, Intents, TextChannel, Role} = require('discord.js');
//const music = require("@koenie06/discord.js-music");
const {Api} = require("@top-gg/sdk");
const {readdir} = require("fs");
const fetch = require("node-fetch");
const config = require("./config.json");
const mongoose = require("mongoose");
const translate = require("translatte");
const Guild = require("./models/Schemas/Guild.js");
const User = require("./models/Schemas/User.js");

module.exports = app;
const client = new Client({
    intents: [
        Intents.FLAGS.GUILD_MESSAGES,
        Intents.FLAGS.GUILD_MEMBERS,
        Intents.FLAGS.GUILDS,
        Intents.FLAGS.GUILD_BANS,
        Intents.FLAGS.GUILD_INTEGRATIONS,
        Intents.FLAGS.GUILD_VOICE_STATES
    ]
});



(async () => {
    //connect to database
    await mongoose.connect("mongodb+srv://zarssak:lumpy10oct@index.nslxn.mongodb.net/index?retryWrites=true&w=majority")
    .then(() => {
        console.log("connected to database");
    });

    //commands
    const slashCommands = new Collection();
    let slashCommandsList = new Array();
    const messageCommands = new Collection();
    let paths = {
        slash: `${__dirname}/models/commands/slash/`,
        message: `${__dirname}/models/commands/message/`
    }
    readdir(paths.message, (err, dirs) => {
        dirs.forEach((dir) => {
            readdir(paths.message + dir, (err, files) => files.forEach((file) => {
                let command = require(paths.message + dir + "/" + file);
                messageCommands.set(command.help.name, command);
            }));
        });
    });
    readdir(paths.slash, (err, dirs) => {
        dirs.forEach((dir) => {
            readdir(paths.slash + dir, (err, files) => files.forEach((file) => {
                let command = require(paths.slash + dir + "/" + file);
                slashCommandsList.push(command.slashCommand);
                slashCommands.set(command.help.name, command);
            }));
        });
    });

    //bot ready
    client.on("ready", async () => {
        //await client.application.commands.set(slashCommandsList);
        client.user.setPresence({
            status: "online",
            afk: false,
            activities: [
                {
                    name: `/help | ${client.guilds.cache.size} guilds`,
                    type: "STREAMING",
                    url: "https://www.youtube.com/watch?v=dQw4w9WgXcQ"
                }
            ]
        });
        let api = new Api(config.topggToken);
        await api.postStats({
            serverCount: client.guilds.cache.size
        });
        console.log("ready");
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
        if(message.content.startsWith(config.prefix)){
            let args = message.content.slice(config.prefix.length).split(" ");
            if(messageCommands.has(args[0])){
                let language;
                await Guild.findOne({id: message.guildId}).then((guild) => language = guild.get("language"));
                let embed = new MessageEmbed()
                .setColor("RANDOM")
                .setTimestamp()
                .setFooter(`© ${client.user.username}`, client.user.avatarURL());
                let commandArguments = {
                    config,
                    client,
                    message,
                    embed,
                    fetch,
                    Guild,
                    translate,
                    language,
                    User,
                    args,
                }
                await messageCommands.get(args[0]).run(commandArguments).then(async () => {
                    console.log(`command ${args[0]} used with success by ${message.author.username}#${message.author.discriminator}`);
                }).catch(async (err) => {
                    console.log(err);
                });
            }
        }
    });

    //interactions
    client.on("interactionCreate", async (interaction) => {
        if(!interaction.isCommand() && !slashCommands.has(interaction.commandName)  && interaction.applicationId !== client.user.id || !interaction.inGuild) return;
        await User.findOne({id: interaction.user.id}).then(async (user) => {
            let coins = await user.get("coins") + 1;
            let experience = await user.get("experience") + 1;
            let level = await user.get("level");
            if(experience === 20){
                experience = 0;
                level++;
                interaction.user.send(`You reached level ${level}!`);
            }
            await User.findOneAndUpdate({id: interaction.user.id}, {coins, experience, level});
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
        });
        let guild = await Guild.findOne({id: interaction.guildId});
        let language;
        if(guild !== null) language = await guild.get("language");
        else language = "en";
        let embed = new MessageEmbed()
        .setColor("RANDOM")
        .setTimestamp()
        .setFooter(`© ${client.user.username}`, client.user.avatarURL());
        let commandArguments = {
            config,
            client,
            interaction,
            embed,
            slashCommands,
            fetch,
            Guild,
            translate,
            language,
            User,
            //music
        }
        await slashCommands.get(interaction.commandName).run(commandArguments).then(async () => {
            console.log(`command ${interaction.commandName} used with success by ${interaction.user.username}#${interaction.user.discriminator}`);
        }).catch(async (err) => {
            console.error(err);
            await interaction.reply("there is an error please contact the support to: https://discord.gg/qjw2BKSGxv");
        });
    });

    //guildMemberAdd
    client.on("guildMemberAdd", async member => {
        let guild = await Guild.findOne({id: member.guild.id});
        if(guild === null || guild === undefined) return;
        else{
            let welcomeChannel = await guild.get("welcomeChannel");
            let autoRole = await guild.get("autoRole");
            if(welcomeChannel === undefined || welcomeChannel === null) delete welcomeChannel;
            else{
                let channel = new TextChannel(member.guild, JSON.parse(welcomeChannel));
                channel.send(`Welcome <@${member.id}>`);
            }
            if(autoRole === undefined || autoRole === null) delete autoRole;
            else{
                autoRole = JSON.parse(autoRole);
                let role = new Role(client, autoRole, member.guild);
                member.roles.add(role);
            }
        }
    });
    //bot login
    client.login(config.token);
})();