const mongoose = require('mongoose');
mongoose.pluralize(null);
const productSchema = new mongoose.Schema({
    _id:mongoose.Schema.Types.ObjectId,
    pid:Number,
    pname:String,
    price:Number,
    pdesc:String,
    cid:Number
});
module.exports = mongoose.model('product', productSchema);