import prisma from "../db";
import { TCreateProduct, TEditProduct, TProductId } from "./Product.type";

const findProducts = async () => {
  const products = await prisma.product.findMany();

  return products;
};

const findProductById = async (id: number) => {
  const product = await prisma.product.findUnique({
    where: {
      id,
    },
  });

  return product;
};

const insertProduct = async (productData: TCreateProduct) => {
  const product = await prisma.product.create({
    data: {
      name: productData.name,
      description: productData.description,
      image: productData.image,
      price: productData.price,
    },
  });

  return product;
};

const deleteProduct = async (id: TProductId) => {
  await prisma.product.delete({
    where: {
      id,
    },
  });

  return;
};

const editProduct = async (id: TProductId, productData: TEditProduct) => {
  const product = await prisma.product.update({
    where: {
      id,
    },
    data: {
      name: productData.name,
      description: productData.description,
      image: productData.image,
      price: productData.price,
    },
  });

  return product;
};

export {
  findProducts,
  findProductById,
  insertProduct,
  deleteProduct,
  editProduct,
};
