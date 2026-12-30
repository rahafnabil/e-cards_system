const mongoose = require('mongoose')

const packageSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    price: {
        type: Number,
        required:true,
        min:0
    },
    quantity:{
        type:Number,
        required:false,
        default:0,
        min:0
    }
}, {timestamps: true})

const EcardSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    image: {
        type: String
    },
    createdBy:{
       type:mongoose.Schema.Types.ObjectId,
       ref:'User',
       required:true
    },
    eCardPackages:[packageSchema]

    
}, {timestamps: true})

const Ecard = mongoose.model('Ecard', EcardSchema)

module.exports = Ecard