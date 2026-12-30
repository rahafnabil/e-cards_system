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
const Package = mongoose.model('Package', packageSchema)

module.exports = Package