const mongoose = require("mongoose")
export default async function dbRun() {
    try {
        let a = await mongoose.connect('mongodb://localhost:27017/test')
        console.log("connected successful with DB")
    } catch (error) { console.log("not Connected with DB") }

}