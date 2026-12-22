const { default: mongoose } = require('mongoose');
const productModel = require('../models/product');
module.exports = {
    getAll: (req, res) => {
        productModel.find()
            .then((data) => {
                return res.status(200).json(data);
            })
            .catch((err) => res.status(500).json({ message: err.message }));
    },

    getByID: (req, res) => {
        const id=req.params.id;
        productModel.findOne({ pid: id })
            .then((data) => {
                if (!data) return res.status(404).json({ message: "product not found" });
                return res.status(200).json(data);
            })
            .catch((err) => res.status(500).json({ message: err.message }));
    },

    Add: (req, res) => {
        req.body._id =new mongoose.Types.ObjectId
        productModel.create(req.body)
            .then((data) => res.status(201).json(data))
            .catch((err) => res.status(500).json({ message: err.message }));
    },

    Update: (req, res) => {
        const id = req.params.id;
        productModel.findOneAndUpdate({ pid: id }, req.body, { new: true })
            .then((data) => {
                if (!data) return res.status(404).json({ message: "product not found" });
                return res.status(200).json(data);
            })
            .catch((err) => res.status(500).json({ message: err.message }));
    },

    Delete: (req, res) => {
        const id = req.params.id;
        productModel.findOneAndDelete({ pid: id })
            .then((data) => {
                if (!data) return res.status(404).json({ message: "product not found" });
                return res.status(200).json({ message: "deleted" });
            })
            .catch((err) => res.status(500).json({ message: err.message }));
    }
};