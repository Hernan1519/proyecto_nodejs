import express from 'express';
import { verifyToken } from '../middleware/auth.middleware.js';
import { getAllProducts, getProductById, createProduct, updateProduct, deleteProduct } from '../controllers/products.controller.js';

const router = express.Router();

router.get('/products', getAllProducts);
router.get('/products/:id', getProductById);

router.post('/products/create', verifyToken, createProduct);
router.put('/products/update/:id', verifyToken, updateProduct);
router.delete('/products/:id', verifyToken, deleteProduct);

export default router;