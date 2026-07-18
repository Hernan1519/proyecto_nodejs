import { db } from "../config/firebase.js";
import { collection, getDocs, getDoc, addDoc, deleteDoc, doc, updateDoc } from "firebase/firestore";

const productsCollection = collection(db, "products");

export const modelGetAll = async () => {
    const querySnapshot = await getDocs(productsCollection);
    const products = [];
    querySnapshot.forEach((doc) => {
        products.push({ id: doc.id, ...doc.data() });
    });
    return products;
};

export const modelGetById = async (id) => {
    const productDocRef = doc(productsCollection, id);
    const productDoc = await getDoc(productDocRef);
    if (productDoc.exists()) {
        return { id: productDoc.id, ...productDoc.data() };
    }
    return null;
};

export const modelSave = async (productData) => {
    const docRef = await addDoc(productsCollection, productData);
    return { id: docRef.id, ...productData };
};

export const modelUpdate = async (id, productData) => {
    const productDocRef = doc(productsCollection, id);
    await updateDoc(productDocRef, productData);
    return { id, ...productData };
};

export const modelDelete = async (id) => {
    const productDocRef = doc(productsCollection, id);
    await deleteDoc(productDocRef);
    return true;
};