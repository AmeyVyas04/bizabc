import mongoose from "mongoose";

const contactScheama=new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true
    },
    phone:{
        type:String,
        required:true
    },
    message:{
        type:String,
        required:true
    }
})

const Contact=mongoose.models.Contact || mongoose.model("Contact",contactScheama)

export default Contact