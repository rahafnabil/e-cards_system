const mongoose = require('mongoose')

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
    eCardPackages:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'Package'
    }

    
}, {timestamps: true})

const Ecard = mongoose.model('Ecard', EcardSchema)

module.exports = Ecard