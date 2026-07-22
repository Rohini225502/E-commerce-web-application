import { useEffect, useState } from "react";
import { getMyOrders } from "../services/orderService";

const Orders = () => {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const data = await getMyOrders();
      setOrders(data);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div>
      <h1>My Orders</h1>

      {orders.length === 0 ? (
        <p>No orders found</p>
      ) : (
        orders.map((order) => (
          <div key={order._id}>
            <h3>Order ID: {order._id}</h3>

            <p>
              Total Amount: ₹{order.totalAmount}
            </p>

            <p>
              Status: {order.status || "Placed"}
            </p>

            <hr />
          </div>
        ))
      )}
    </div>
  );
};

export default Orders;