import express from "express";
import dotenv from "dotenv";
import { PrismaClient } from "@prisma/client";
import productController from "./product/product.controller";

const prisma = new PrismaClient();
const app = express();

dotenv.config();

const PORT = process.env.PORT || 3000;

app.use(express.json());

app.get("/api", (req, res) => {
  res.send("Welcome to my API");
});

app.use("/products", productController);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
