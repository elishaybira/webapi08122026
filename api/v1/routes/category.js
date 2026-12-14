const express=require('express'); 
const categoryController = require('../controllers/category'); 
const router = express.Router();

router.get('/',categoryController.getAll); 
router.get('/:id',categoryController.getByID); 
router.post('/', categoryController.Add);
router.put('/:id', categoryController.Update);
router.delete('/:id',categoryController.Delete);
module.exports = router;
