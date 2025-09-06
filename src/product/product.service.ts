import prisma from "../db";
import {
  editProduct,
  findProductById,
  findProducts,
  insertProduct,
} from "./product.repository";
import { TCreateProduct, TEditProduct, TProductId } from "./Product.type";

const getAllProducts = async () => {
  const products = await findProducts();

  return products;
};

const getProductById = async (id: TProductId) => {
  const product = await findProductById(id);

  if (!product) {
    throw Error("Product not found");
  }

  return product;
};

const createProduct = async (newProductData: TCreateProduct) => {
  const product = await insertProduct(newProductData);

  return product;
};

const deleteProduct = async (id: TProductId) => {
  await getProductById(id);

  await deleteProduct(id);
};

const editProductById = async (id: TProductId, productData: TEditProduct) => {
  await getProductById(id);

  const product = await editProduct(id, productData);

  return product;
};

export {
  getAllProducts,
  getProductById,
  createProduct,
  deleteProduct,
  editProductById,
};
