const express=require("express");
const app=express();
const mongoose=require("mongoose");
const path=require("path");
const Chat=require("./models/chat.js");
const MethodOverride=require("method-override")

app.set("views",path.join(__dirname,"views"));
app.set("view engine","ejs");
app.use(express.static(path.join(__dirname,"public")));
app.use(express.urlencoded({extended: true}))
app.use(MethodOverride("method"));

main().then((res)=>{
  console.log("Connection established");
})
.catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/whatsapp');
}

app.get("/chat",async(req,res)=>{
 let chats=await Chat.find();
 console.log(chats);
 res.render("index.ejs",{chats});
})

//add route

app.get("/chat/new",(req,res)=>{
  res.render("new.ejs");
})

app.post("/chat",(req,res)=>{
  let {from,to,msg}=req.body;
  let newchat=new Chat({
    from:from,
    to:to,
    msg:msg,
    Created_At: new Date()
  })
  newchat.save().then((res)=>{
    console.log(res)
  })
    .catch((err)=>{
    console.log(err);
  })
   res.redirect("/chat");
})

//edit route
app.get("/chat/:id/edit",async (req,res)=>{
  let {id}=req.params;
  let chatData=await Chat.findById(id);
  res.render("edit.ejs",{chat:chatData});
})

app.put("/chat/:id" ,async(req,res)=>{
  let {id}=req.params;
  let{msg}=req.body;
  await Chat.findByIdAndUpdate(id, { msg: msg }, { runValidators: true, new: true });
  res.redirect("/chat");
})

app.delete("/chat/:id" ,async(req,res)=>{
  let {id}=req.params;
  await Chat.findByIdAndDelete(id);
  res.redirect("/chat");
})

app.listen(8080,()=>{
  console.log("server started")
});