const Order = require("../models/Order");

const createOrder = async (req, res) => {
  console.log("CREATE ORDER FUNCTION CALLED");
  try {
    console.log("USER:", req.user);
    console.log("BODY:", req.body);

    const { products, totalAmount } = req.body;

    const order = await Order.create({
  user: req.user.id,
  products,
  totalAmount,
});
    console.log("ORDER CREATED:", order);

    res.status(201).json(order);

  } catch (error) {
    console.log("FULL ERROR:", error);

    res.status(500).json({
      message: error.message,
    });
  }
};
const getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user.id }).populate(
      "products.product"
    );

    res.json(orders);
  } catch (error) {
  console.log("ORDER ERROR:", error.message);

  res.status(500).json({
    message: error.message,
  });
}
};

module.exports = {
  createOrder,
  getMyOrders,
};