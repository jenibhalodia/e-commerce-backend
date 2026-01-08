const express = require('express');
const router = express.Router();

router.post('/add' , addToCart);
router.get('/:id' , getCart);
router.put('/:productId' , updateCart);
router.delete('/:productId' , removeFromCart);
router.delete('/clear' , clearCart);

module.exports = router;