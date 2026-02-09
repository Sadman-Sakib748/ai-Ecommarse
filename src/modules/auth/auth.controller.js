import { registerUser, loginUser } from "./auth.service.js";

export const register = async (req, res, next) => {
  try {
    res.json(await registerUser(req.body));
  } catch (e) {
    next(e);
  }
};

export const login = async (req, res, next) => {
  try {
    res.json(await loginUser(req.body));
  } catch (e) {
    next(e);
  }
};
