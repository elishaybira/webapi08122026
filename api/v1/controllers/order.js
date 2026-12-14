module.exports ={
    getAll:(req, res)=>{ console.log('ALL Orders'); return res.status(200).json({ msg: 'ALL Orders' });},
    getByID:(req, res)=>{ console.log('Get Order By ID'); return res.status(200).json({ msg: 'Order details' });},
    Add:(req, res)=>{ console.log('Add New Order'); return res.status(201).json({ msg: 'Order created' });},
    Update:(req, res)=>{ console.log('Update Order By ID'); return res.status(200).json({ msg: 'Order updated' });},
    Delete:(req, res)=>{ console.log('Delete Order By ID'); return res.status(200).json({ msg: 'Order deleted' });},
};