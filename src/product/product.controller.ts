import express from "express";

import {
  createProduct,
  deleteProduct,
  getAllProducts,
  getProductById,
  editProductById,
} from "./product.service";

const router = express.Router();

router.get("/", async (req, res) => {
  const products = await getAllProducts();

  res.send(products);
});

router.get("/:id", async (req, res) => {
  try {
    const productId = Number(req.params.id);

    const product = await getProductById(productId);

    res.send(product);
  } catch (error: any) {
    res.status(400).send(error.message);
  }
});

router.post("/", async (req, res) => {
  try {
    const newProductData = req.body;

    const product = await createProduct(newProductData);

    res.send({
      data: product,
      message: "create product success",
    });
  } catch (error: any) {
    res.status(400).send(error.message);
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const productId = Number(req.params.id);

    await deleteProduct(productId);

    res.send("product deleted");
  } catch (error: any) {
    res.status(400).send(error.message);
  }
});

router.put("/:id", async (req, res) => {
  const productId = Number(req.params.id);
  const productData = req.body;

  if (
    !(
      productData.name &&
      productData.description &&
      productData.image &&
      productData.price
    )
  ) {
    return res.status(400).send("Some fields are missing");
  }

  const product = await editProductById(productId, productData);

  res.send({
    data: product,
    message: "edit product success",
  });
});

router.patch("/:id", async (req, res) => {
  try {
    const productId = Number(req.params.id);
    const productData = req.body;

    const product = await editProductById(productId, productData);

    res.send({
      data: product,
      message: "edit product success",
    });
  } catch (error: any) {
    res.status(400).send(error.message);
  }
});

export default router;
