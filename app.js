const express=require('express');
const app=express();
const productRouter=require('./api/v1/routes/product'); 
const userRouter=require('./api/v1/routes/user'); 
const orderRouter=require('./api/v1/routes/order');
const categoryRouter=require('./api/v1/routes/category'); 

app.use((req, res, next) => {
    let arr = ["127.0.0.1", "::1" , "0.0.0.0", "172.20.10.2"];
    for (let i = 0; i < arr.length; i++)
        if (req.ip === arr[i]) 
            return next();
    return res.status(403).json({ message: "you are not authorized" });
});
app.use('/product',  productRouter);
app.use('/user',  userRouter);
app.use('/order',  orderRouter);
app.use('/category',  categoryRouter);

module.exports=app; 
