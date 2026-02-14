import express, { Request, Response } from "express";
import sequelize from "./config/db";
import { Product } from "./models/product.model";

const port = 8080;
const app = express();
app.use(express.json());

// GET API:
app.get("/api/products", async (_req: Request, res: Response) => {
  try {
    const products = await Product.findAll();

    if (!products) {
      return res.status(404).json({ ok: false, message: "Products not found" });
    }

    res
      .status(200)
      .json({ ok: true, message: "Failed to fetch products", data: products });
  } catch (err) {
    res.status(500).json({ ok: false, message: "Failed to fetch products" });
  }
});

// POST API:
app.post("/api/products", async (req: Request, res: Response) => {
  try {
    const { name, description } = req.body;

    if (!name && !description) {
      return res.status(400).json({
        ok: false,
        message: "Product name and description are required",
      });
    }

    const product = await Product.create({ name, description });

    res.status(201).json({
      ok: true,
      message: "Product created successfully",
      data: product,
    });
  } catch (err) {
    res.status(500).json({ ok: false, message: "Failed to create product" });
  }
});

const startServer = async () => {
  try {
    await sequelize.authenticate();
    console.log("Database connected successfully");
    await sequelize.sync({ force: true });
    console.log("Models connected successfully");

    app.listen(port, () => {
      console.log(`Server running on port: ${port}`);
    });
  } catch (error) {
    console.error(`Failed to start server: ${error}`);
  }
};

startServer();
