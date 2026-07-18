import * as productsModel from "../model/products.model.js";

export const serviceGetAllProducts = async () => {
    return await productsModel.modelGetAll();
};

export const serviceGetProductById = async (id) => {
    return await productsModel.modelGetById(id);
};

export const serviceCreateProduct = async (productData) => {
    if (!productData.name || !productData.price) {
        throw new Error("BAD_REQUEST: El nombre y el precio son campos obligatorios.");
    }
    if (productData.price <= 0) {
        throw new Error("BAD_REQUEST: El precio del producto debe ser mayor a cero.");
    }
    return await productsModel.modelSave(productData);
};

export const serviceUpdateProduct = async (id, productData) => {
    const existingProduct = await productsModel.modelGetById(id);
    if (!existingProduct) {
        throw new Error("NOT_FOUND");
    }
    if (productData.name !== undefined && !productData.name) {
        throw new Error("BAD_REQUEST: El nombre no puede estar vacío.");
    }
    if (productData.price !== undefined && productData.price <= 0) {
        throw new Error("BAD_REQUEST: El precio del producto debe ser mayor a cero.");
    }
    return await productsModel.modelUpdate(id, productData);
};

export const serviceDeleteProduct = async (id) => {
    const existingProduct = await productsModel.modelGetById(id);
    if (!existingProduct) {
        throw new Error("NOT_FOUND");
    }
    return await productsModel.modelDelete(id);
};