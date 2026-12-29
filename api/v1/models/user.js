const mongoose = require('mongoose');
mongoose.pluralize(null);

const productSchema = new mongoose.Schema({
    _id:mongoose.Schema.Types.ObjectId,
    userid:Number,
    username:String,
    pass:String,
    fullname:String
});
module.exports = mongoose.model('user', productSchema);