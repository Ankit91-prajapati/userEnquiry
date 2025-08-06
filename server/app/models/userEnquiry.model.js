let mongoose = require('mongoose')

let enquirySchema = mongoose.Schema({
    name:{
        type:String,
        required:true,
    },

    email:{
        type:String,
        required:true,
        unique:true,
    },

    phone:{
        type:Number,
        required:true,
    }
    ,
    message:{
         type:String,
        required:true,
    }

    
});

let enquiryModel = mongoose.model('userEnquiry' , enquirySchema)
module.exports = enquiryModel