const mongoose = require('mongoose');
mongoose.pluralize(null);
const productSchema = new mongoose.Schema({
    _id:mongoose.Schema.Types.ObjectId,
    product_id:Number,
    product_name:String,
    product_price:Number,
    product_desc:String,
    product_cid:Number
});
module.exports = mongoose.model('product', productSchema);