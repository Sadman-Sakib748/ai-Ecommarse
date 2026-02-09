import jwt from "jsonwebtoken";

const auth = (roles = []) => async (req, res, next) => {
  try {
    // Header থেকে token নেওয়া
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith("Bearer "))
      return res.status(401).json({ message: "Unauthorized" });

    const token = authHeader.split(" ")[1];

    // Token verify করা
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Role check
    if (roles.length && !roles.includes(decoded.role))
      return res.status(403).json({ message: "Forbidden" });

    // req.user attach
    req.user = decoded;

    next();
  } catch (err) {
    // Token expired / invalid
    return res.status(401).json({ message: "Unauthorized", error: err.message });
  }
};

export default auth;
