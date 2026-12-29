const { default: mongoose } = require('mongoose');
const userModel = require('../models/user');
const bycrpt = require('bcrypt');
const saltRounds = 10;
module.exports = {
    getAll: (req, res) => {
        userModel.find()
            .then((data) => {
                return res.status(200).json(data);
            })
            .catch((err) => res.status(500).json({ message: err.message }));
    },

    getByID: (req, res) => {
        const id=req.params.id;
        userModel.findOne({ _id: id })
            .then((data) => {
                if (!data) return res.status(404).json({ message: "user not found" });
                return res.status(200).json(data);
            })
            .catch((err) => res.status(500).json({ message: err.message }));
    },

    Add: (req, res) => {
        req.body._id =new mongoose.Types.ObjectId();
        bycrpt.hash(req.body.pass, saltRounds).then((hashpass) => {
            req.body.pass = hashpass;
            userModel.create(req.body)
                .then((data) => res.status(201).json(data))
                .catch((err) => res.status(500).json({ message: err.message }));
        });
    },

    Update: (req, res) => {
        const id = req.params.id;
        userModel.findOneAndUpdate({ _id: id }, req.body, { new: true })
            .then((data) => {
                if (!data) return res.status(404).json({ message: "user not found" });
                return res.status(200).json(data);
            })
            .catch((err) => res.status(500).json({ message: err.message }));
    },

    Delete: (req, res) => {
        const id = req.params.id;
        userModel.findOneAndDelete({ _id: id })
            .then((data) => {
                if (!data) return res.status(404).json({ message: "user not found" });
                return res.status(200).json({ message: "deleted" });
            })
            .catch((err) => res.status(500).json({ message: err.message }));
    },

    Login: (req, res) => {
        const user = req.body.username;
        const pass = req.body.pass;
        userModel.findOne({ username: user })
            .then((data) => {
                if (data.length == 0)//במידה ואין משתמש כזה במערכת אז המערך יהיה ריק בגודל 0
                     return res.status(401).json({ message: "wrong username or password" });
                const hashpass = data[0].hashpass;//שליפת הסיסמא המוצפנת מהמערך של המשתמשים 
                const status = bycrpt.compareSync(pass, hashpass); // בדיקה עם הסיסמא תואמת למה שנמצאת במערכת או לא
                if (!status)
                     return res.status(401).json({ message: "wrong username or password" });
                const token = jwt.sign({ Uid: data[0].uid, }, process.env.JWT_SECRET, { expiresIn: "1h" });

            })
            .catch((err) => res.status(500).json({ message: err.message }));
    }

};