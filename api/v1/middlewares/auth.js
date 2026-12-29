const jwt=require('jsonwebtoken'); // חיבור לספריית ג'ייסון ווב טוקן
module.exports =((req, res, next) => {
    try{
         const authString = req.headers.authorization;
         const token = authString.split(" ")[1];
         const obj = jwt.verify(token,process.env.JWT_SECRET);
         console.log(obj);
         req.Uid=obj.Uid; //הוספה של שדה חדש לבקשה עם קוד המשתמש ששלח את הבקשה
         next();
    }
    catch (error) {
        return res.status(500).json({ msg:error.message});
    }

});