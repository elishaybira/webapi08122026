const { default: mongoose } = require('mongoose');
const categoryModel = require('../models/category');
module.exports = {
    getAll: (req, res) => {
        categoryModel.find()
            .then((data) => {
                return res.status(200).json(data);
            })
            .catch((err) => res.status(500).json({ message: err.message }));
    },

    getByID: (req, res) => {
        const id=req.params.id;
        categoryModel.findOne({ _id: id })
            .then((data) => {
                if (!data) return res.status(404).json({ message: "category not found" });
                return res.status(200).json(data);
            })
            .catch((err) => res.status(500).json({ message: err.message }));
    },

    Add: (req, res) => {
        req.body._id =new mongoose.Types.ObjectId
        categoryModel.create(req.body)
            .then((data) => res.status(201).json(data))
            .catch((err) => res.status(500).json({ message: err.message }));
    },

    Update: (req, res) => {
        const id = req.params.id;
        categoryModel.findOneAndUpdate({ _id: id }, req.body, { new: true })
            .then((data) => {
                if (!data) return res.status(404).json({ message: "category not found" });
                return res.status(200).json(data);
            })
            .catch((err) => res.status(500).json({ message: err.message }));
    },

    Delete: (req, res) => {
        const id = req.params.id;
        categoryModel.findOneAndDelete({ _id: id })
            .then((data) => {
                if (!data) return res.status(404).json({ message: "category not found" });
                return res.status(200).json({ message: "deleted" });
            })
            .catch((err) => res.status(500).json({ message: err.message }));
    }
};