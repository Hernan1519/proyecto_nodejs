import * as productsService from '../services/products.services.js';

export const getAllProducts = async (req, res) => {
    try {
        const products = await productsService.serviceGetAllProducts();
        res.status(200).json(products);
    } catch (error) {
        res.status(500).json({ status: 500, error: "Internal Server Error", message: error.message });
    }
};

export const getProductById = async (req, res) => {
    try {
        const product = await productsService.serviceGetProductById(req.params.id);
        if (!product) {
            return res.status(404).json({
                status: 404,
                error: "Not Found",
                message: `El producto con ID '${req.params.id}' no fue encontrado en el catálogo.`
            });
        }
        res.status(200).json(product);
    } catch (error) {
        res.status(500).json({ status: 500, error: "Internal Server Error", message: error.message });
    }
};

export const createProduct = async (req, res) => {
    try {
        const newProduct = await productsService.serviceCreateProduct(req.body);
        res.status(201).json(newProduct);
    } catch (error) {
        if (error.message.startsWith("BAD_REQUEST")) {
            return res.status(400).json({
                status: 400,
                error: "Bad Request",
                message: error.message.split(": ")[1]
            });
        }
        res.status(500).json({ status: 500, error: "Internal Server Error", message: error.message });
    }
};

export const updateProduct = async (req, res) => {
    try {
        const updatedProduct = await productsService.serviceUpdateProduct(req.params.id, req.body);
        res.status(200).json(updatedProduct);
    } catch (error) {
        if (error.message === "NOT_FOUND") {
            return res.status(404).json({
                status: 404,
                error: "Not Found",
                message: `No se pudo modificar: El producto con ID '${req.params.id}' no existe.`
            });
        }
        if (error.message.startsWith("BAD_REQUEST")) {
            return res.status(400).json({
                status: 400,
                error: "Bad Request",
                message: error.message.split(": ")[1]
            });
        }
        res.status(500).json({ status: 500, error: "Internal Server Error", message: error.message });
    }
};

export const deleteProduct = async (req, res) => {
    try {
        await productsService.serviceDeleteProduct(req.params.id);
        res.status(200).json({
            status: 200,
            message: `El producto con ID '${req.params.id}' fue eliminado correctamente de forma lógica.`
        });
    } catch (error) {
        if (error.message === "NOT_FOUND") {
            return res.status(404).json({
                status: 404,
                error: "Not Found",
                message: `No se pudo eliminar: El producto con ID '${req.params.id}' no existe.`
            });
        }
        res.status(500).json({ status: 500, error: "Internal Server Error", message: error.message });
    }
};