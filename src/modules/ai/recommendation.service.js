import Product from "../product/product.model.js";

export const recommend = async () =>
  Product.find().limit(6);
