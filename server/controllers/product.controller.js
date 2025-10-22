import { Product } from "../models/product.model.js";

export async function listProducts(request, reply) {
  const { featured } = request.query ?? {};
  const filter = {};
  if (typeof featured !== "undefined") {
    filter.isFeatured = featured === "true";
  }
  const products = await Product.find(filter).sort({ createdAt: -1 });
  return products;
}

export async function getProductById(request, reply) {
  const { id } = request.params;
  const product = await Product.findById(id);
  if (!product) return reply.code(404).send({ message: "Product not found" });
  return product;
}

export async function createProduct(request, reply) {
  const payload = request.body;
  const product = await Product.create(payload);
  return reply.code(201).send(product);
}

export async function updateProduct(request, reply) {
  const { id } = request.params;
  const payload = request.body;
  const updated = await Product.findByIdAndUpdate(id, payload, { new: true });
  if (!updated) return reply.code(404).send({ message: "Product not found" });
  return updated;
}

export async function deleteProduct(request, reply) {
  const { id } = request.params;
  const deleted = await Product.findByIdAndDelete(id);
  if (!deleted) return reply.code(404).send({ message: "Product not found" });
  return reply.code(204).send();
}
