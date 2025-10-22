import {
  listProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
} from "../controllers/product.controller.js";

export function registerProductRoutes(app) {
  app.get("/api/products", listProducts);
  app.get("/api/products/:id", getProductById);
  app.post("/api/products", {}, createProduct);
  app.put("/api/products/:id", updateProduct);
  app.delete("/api/products/:id", deleteProduct);
}
