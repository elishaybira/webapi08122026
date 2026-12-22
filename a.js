const bycrpt = require('bcrypt');
const pass = '123456';
const saltRounds = 10;
const testpass = '$2b$10$nCWtJkGEO4eJJuHvLW22HOeiPmNsYR1fJsved4S1NSpqR1oE9p7y6';
bycrpt.hash(pass, saltRounds, (err, hash) => {
    if (err) 
        console.log(err);
    else
        console.log(hash);
});

bycrpt.compare(pass, testpass, (err, isMatch) => {
    if (err) 
        console.log(err);
    else
        console.log(isMatch);
});
