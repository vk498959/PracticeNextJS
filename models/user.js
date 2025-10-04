const mongoose=require("mongoose")

const userSchema=new mongoose.Schema({
    fullname:{type:String, required:true},
    username:{type:String,required:true},
    email:{type:String, required:true},
    password:{type:String},
    mob:{type:String},
    dob:{type:String,default:"not Provided"},
    gender:{type:String, default:"not Provided"},
    purpose:{type:String, default:"not provided"}

})
module.exports=mongoose.models.user||mongoose.model("user",userSchema)