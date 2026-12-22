const { default: mongoose } = require('mongoose');
const userModel = require('../models/user');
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
        req.body._id =new mongoose.Types.ObjectId
        userModel.create(req.body)
            .then((data) => res.status(201).json(data))
            .catch((err) => res.status(500).json({ message: err.message }));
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
    }
};