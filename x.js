const jwt = require('jsonwebtoken'); //קישור לספריית ג'ייסון ווב טוקן
const token = jwt.sign({Uid:1 ,Email:"elishaybira@gmail.com"},"myPrivateKey",{expiresIn: "1h"}); //ייצרנו טוקן המכיל אובייקט עם קוד משתמש ומייל
console.log(token);

const obj = jwt.verify(token,"myPrivateKey"); //פענוח הטוקן וחילוץ המידע ששמור בתוכו
console.log(obj);
