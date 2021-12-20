const express = require("express")
const app = express();
const {Webhook} = require("@top-gg/sdk");
let webhook = new Webhook("test")
app.post("/webhook", webhook.listener((vote) =>  {
    console.log(vote);
}));
app.listen(3000);