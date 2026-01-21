const mongoose = require('mongoose')

const userSchema = new mongoose.Schema({
    username : {type : String},
    password : String,
    cart : [{type : mongoose.Schema.Types.ObjectId, ref: 'Item'}],
    orders : [{type : mongoose.Schema.Types.ObjectId, ref: 'Item'}]
})


const adminSchema = new mongoose.Schema({
    username : String,
    password : String,
    
})

const itemSchema = new mongoose.Schema({
    title : String,
    description : String,
    price : Number,
    imageLink : String,
    inStock : Boolean
})

const Admin = mongoose.model('Admin',adminSchema);
const User = mongoose.model('User',userSchema);
const Item = mongoose.model('Item',itemSchema);

module.exports = {
    User,
    Admin,
    Item
}