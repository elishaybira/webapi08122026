module.exports ={
    getAll:(req, res)=>{ console.log('ALL Users'); return res.status(200).json({ msg: 'ALL Users' });},
    getByID:(req, res)=>{ console.log('Get User By ID'); return res.status(200).json({ msg: 'User details' });},
    Add:(req, res)=>{ console.log('Add New User'); return res.status(201).json({ msg: 'User created' });},
    Update:(req, res)=>{ console.log('Update User By ID'); return res.status(200).json({ msg: 'User updated' });},
    Delete:(req, res)=>{ console.log('Delete User By ID'); return res.status(200).json({ msg: 'User deleted' });},
};