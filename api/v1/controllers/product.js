module.exports ={
    getAll:(req, res)=>{ console.log('ALL Products'); return res.status(200).json({ msg: 'ALL Products' });},
    getByID:(req, res)=>{ console.log('Get Product By ID'); return res.status(200).json({ msg: 'Product details' });},
    Add:(req, res)=>{ console.log('Add New Product'); return res.status(201).json({ msg: 'Product created' });},
    Update:(req, res)=>{ console.log('Update Product By ID'); return res.status(200).json({ msg: 'Product updated' });},
    Delete:(req, res)=>{ console.log('Delete Product By ID'); return res.status(200).json({ msg: 'Product deleted' });},
};