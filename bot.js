const TelegramBot = require('node-telegram-bot-api');
const fs = require('fs');

const token = "8785685370:AAHLHGcWay88-UzA9k7NoYE-S1URYpnBxE4";
const bot = new TelegramBot(token, {polling: true});

let users = [];

if (fs.existsSync("users.json")) {
  users = JSON.parse(fs.readFileSync("users.json"));
}

bot.onText(/\/start/, (msg) => {

  const chatId = msg.chat.id;

  if(!users.includes(chatId)){
    users.push(chatId);
    fs.writeFileSync("users.json", JSON.stringify(users));
  }

  bot.sendMessage(chatId,"✅ You subscribed to Water Reminder 💧");
});

function sendReminder(){

  users.forEach(id=>{
    bot.sendMessage(id,"💧 Drink water and take a break");
  });

}

setInterval(sendReminder,1800000);