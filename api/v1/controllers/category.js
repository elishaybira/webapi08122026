module.exports ={
    getAll:(req, res)=>{ console.log('ALL Categories'); return res.status(200).json({ msg: 'ALL Categories' });},
    getByID:(req, res)=>{ console.log('Get Category By ID'); return res.status(200).json({ msg: 'Category details' });},
    Add:(req, res)=>{ console.log('Add New Category'); return res.status(201).json({ msg: 'Category created' });},
    Update:(req, res)=>{ console.log('Update Category By ID'); return res.status(200).json({ msg: 'Category updated' });},
    Delete:(req, res)=>{ console.log('Delete Category By ID'); return res.status(200).json({ msg: 'Category deleted' });},
};