import User from "../user/user.model.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export const registerUser = async (data) => {
  data.password = await bcrypt.hash(data.password, 10);
  return User.create(data);
};

export const loginUser = async ({ email, password }) => {
  const user = await User.findOne({ email });
  if (!user) throw Error("Invalid");

  const ok = await bcrypt.compare(password, user.password);
  if (!ok) throw Error("Invalid");

  const token = jwt.sign(
    { id: user._id, role: user.role },
    process.env.JWT_SECRET
  );

  return { user, token };
};
