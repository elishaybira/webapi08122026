const bycrpt = require('bcrypt');
const pass = '123456';
const saltRounds = 6;
let hashFromPass ="$2b$10$OZQxbIl94dQaHnps4zoXtOnswWVUBzbojAFsshjLH1WvshFf4Ah16"
bycrpt.hash(pass, saltRounds, (err, hash) => {
    if (err) 
        console.log(err);
    else
        console.log(hash);
});