import Order from "./order.model.js";
export const place = async (req, res) =>
  res.json(await Order.create({ user: req.user.id, ...req.body }));
export const my = async (req, res) =>
  res.json(await Order.find({ user: req.user.id }));
