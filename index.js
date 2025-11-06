const express = require("express");
const app = express();
const mongoose = require("mongoose");
const path = require("path");
const Chat = require("./models/chat.js");
const methodOverride = require("method-override");
const ExpressError = require("./ExpressError");
const wrapAsync = require("./utils/wrapAsync");

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");
app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));

main()
  .then(() => console.log("✅ Connection established"))
  .catch((err) => console.log(err));

async function main() {
  await mongoose.connect("mongodb://127.0.0.1:27017/fakewhatsapp");
}

 

// ROUTES
app.get("/chat", wrapAsync(async (req, res) => {
  const chats = await Chat.find();
  res.render("index.ejs", { chats });
}));

app.get("/chat/new", (req, res) => {
  res.render("new.ejs");
});

app.post("/chat", wrapAsync(async (req, res) => {
  const { from, to, msg } = req.body;
  const newChat = new Chat({ from, to, msg, Created_At: new Date() });
  await newChat.save();
  res.redirect("/chat");
}));

app.get("/chat/:id/edit", wrapAsync(async (req, res) => {
  const { id } = req.params;
  const chat = await Chat.findById(id);
  if (!chat) throw new ExpressError(404, "Chat not found");
  res.render("edit.ejs", { chat });
}));

app.put("/chat/:id", wrapAsync(async (req, res) => {
  const { id } = req.params;
  const { msg } = req.body;
  await Chat.findByIdAndUpdate(id, { msg }, { runValidators: true, new: true });
  res.redirect("/chat");
}));

app.delete("/chat/:id", wrapAsync(async (req, res) => {
  const { id } = req.params;
  await Chat.findByIdAndDelete(id);
  res.redirect("/chat");
}));

app.use((req, res, next) => {
  next(new ExpressError(404, "Page Not Found"));
});

// ERROR HANDLER
app.use((err, req, res, next) => {
  console.error("Error name:", err.name);

  // 🧠 Handle Mongoose invalid ObjectId errors (CastError)
  if (err.name === "CastError") {
    err.status = 400;
    err.message = "Invalid Chat ID format!";
  }

  // 🧠 Handle Mongoose validation errors (ValidationError)
  if (err.name === "ValidationError") {
    err.status = 400;
    err.message = "Validation failed! Please check your input fields.";
  }

  // 🧠 Default fallback
  const { status = 500, message = "Something went wrong!" } = err;
  res.status(status).send(message);
});


app.listen(8080, () => console.log("🚀 Server started on http://localhost:8080"));
