const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    email : String,
    password : String,
    role : {
        type : String,
        enum : ['engineer', 'site_engineer'],
        required : true
    }
}, { timestamps : true });

const User = mongoose.model('User', userSchema);
module.exports = User;