import User from "./user.model.js";
export const profile = async (req, res) =>
  res.json(await User.findById(req.user.id).select("-password"));
