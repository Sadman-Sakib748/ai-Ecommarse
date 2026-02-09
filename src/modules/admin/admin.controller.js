import User from "../user/user.model.js";
import Order from "../order/order.model.js";

export const stats = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();
    const totalOrders = await Order.countDocuments();

    res.json({
      users: totalUsers,
      orders: totalOrders
    });
  } catch (error) {
    console.error("Admin Stats Error:", error);
    res.status(500).json({ message: "Internal Server Error", error: error.message });
  }
};
