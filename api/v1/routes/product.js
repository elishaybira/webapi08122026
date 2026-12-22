const express=require('express'); 
const productController = require('../controllers/product'); 
const router = express.Router();

router.get('/',productController.getAll); 
router.get('/:id',productController.getByID); 
router.post('/', productController.Add);
router.put('/:id', productController.Update);
router.delete('/:id',productController.Delete);

module.exports = router;
