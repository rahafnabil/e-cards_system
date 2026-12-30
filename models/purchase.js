const mongoose = require('mongoose')

const purchaseSchema = new mongoose.Schema({
    phoneNum: {
        type: Number,
        required: true,
    },
    total: {
        type: Number,
        required: true,
        min:0
    },
    purchaseDate:{
        type:Date,
        required:true
    },
    receiptNum:{
        type:Number,
        required: true
    },
    cartItems:{
        type:Array,
        required:true
    },
    createdBy:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'User',
        required:true
    }
}, {timestamps: true})

const Purchase = mongoose.model('Purchase', purchaseSchema)

module.exports = Purchase