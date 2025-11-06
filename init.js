const mongoose = require("mongoose");
const Chat = require("./models/chat.js"); // ✅ Corrected path & variable name

// ✅ MongoDB connection
main()
  .then(() => console.log("✅ Connection established"))
  .catch((err) => console.log("❌ Connection error:", err));

async function main() {
  await mongoose.connect("mongodb://127.0.0.1:27017/fakewhatsapp");
}

// ✅ Sample chat data
let all_chats = [
  {
    from: "Ritwick",
    to: "Rohit",
    msg: "Hey! How are you doing?",
    Created_At: new Date()
  },
  {
    from: "Rohit",
    to: "Ritwick",
    msg: "I’m good bro! Working on a new project.",
    Created_At: new Date()
  },
  {
    from: "Rana",
    to: "Ritwick",
    msg: "Can we meet tomorrow for coffee?",
    Created_At: new Date()
  },
  {
    from: "Aman",
    to: "Rana",
    msg: "Sure! Let’s meet near the office.",
    Created_At: new Date()
  },
  {
    from: "Ritwick",
    to: "Aman",
    msg: "Don’t forget to bring your laptop.",
    Created_At: new Date()
  }
];

// ✅ Insert data using insertMany()
Chat.insertMany(all_chats)
  .then((res) => {
    console.log("✅ Data inserted successfully!");
    console.log(res);
  })
  .catch((err) => {
    console.log("❌ Error inserting data:", err);
  });
