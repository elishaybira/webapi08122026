const express=require('express');
const auth=require('./api/v1/middlewares/auth');
const app=express();
const productRouter=require('./api/v1/routes/product'); 
const userRouter=require('./api/v1/routes/user'); 
const orderRouter=require('./api/v1/routes/order');
const categoryRouter=require('./api/v1/routes/category'); 

const mongoose = require('mongoose');

const connStr = `mongodb+srv://${process.env.MONGO_USER}:${process.env.MONGO_PASS}@cluster0.5g59sjh.mongodb.net/ecom`;

mongoose.connect(connStr).then(() => console.log("connected to mongoDB"));

app.use(express.json());
app.use(express.urlencoded());

app.use((req, res, next) => {
    const allowedIPs = ["127.0.0.1", "::1", "0.0.0.0", "172.20.10.2"];
    const clientIp = (req.ip || "").replace(/^::ffff:/, "");

    if (allowedIPs.includes(clientIp)) {
        return next();
    }
    return res.status(403).json({ message: "you are not authorized" });
});
app.use(auth); //הוספת המידלוור של אימות המשתמש לכל הבקשות שמגיעות לשרת
app.use('/product', productRouter);
app.use('/user', userRouter);
app.use('/order', orderRouter);
app.use('/category', categoryRouter);


module.exports=app; 
