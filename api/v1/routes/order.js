const express=require('express'); 
const orderController = require('../controllers/order'); 
const router = express.Router();

router.get('/',orderController.getAll); 
router.get('/:id',orderController.getByID); 
router.post('/', orderController.Add);
router.put('/:id', orderController.Update);
router.delete('/:id',orderController.Delete);
module.exports = router;
