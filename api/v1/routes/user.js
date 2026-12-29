const express=require('express'); 
const userController = require('../controllers/user'); 
const router = express.Router();

router.get('/',userController.getAll); 
router.get('/:id',userController.getByID); 
router.post('/', userController.Add);
router.put('/:id', userController.Update);
router.delete('/:id',userController.Delete);
router.post('/login',userController.Login);

module.exports = router;
