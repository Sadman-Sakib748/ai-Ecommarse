import { recommend } from "./recommendation.service.js";

export const recommendProducts = async (req, res) => {
  const products = await recommend();
  res.json(products);
};
