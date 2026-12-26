const mongoose = require('mongoose')

const menuShema = new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    price:{
        type:Number,
        required:true
    },
    category:{
        type:String,
        enum:["starter" , "maincourse" , "dessert" , "beverage","sweet","snacks"],
        required:true   
    },
    description:{
        type:String,
        required:true   
    }
})

module.exports = mongoose.model('Menu' , menuShema)