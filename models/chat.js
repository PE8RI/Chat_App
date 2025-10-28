 
const mongoose=require("mongoose");

const chatSchema=new mongoose.Schema({
  from:{
    type:String,
    required:true
  },
  to:{
    type:String,
    required:true
  },
  msg:{
    type:String,
    maxLength:50
  },
  Created_At:{
    type:Date,
    required:true
  }
})

const Chat=mongoose.model("chat",chatSchema);
module.exports=Chat;