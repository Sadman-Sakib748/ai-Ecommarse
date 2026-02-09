import Product from "./product.model.js";
export const create = async (req, res) =>
  res.json(await Product.create(req.body));
export const all = async (req, res) =>
  res.json(await Product.find());
