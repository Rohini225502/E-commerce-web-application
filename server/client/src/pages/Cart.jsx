import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { createOrder } from "../services/orderService";

const Cart = () => {
  const { cart } = useContext(CartContext);

  const checkout = async () => {
    if (cart.length === 0) {
      alert("Your cart is empty!");
      return;
    }

    try {
      const products = cart.map((item) => ({
        product: item._id,
        quantity: 1,
      }));

      const totalAmount = cart.reduce(
        (total, item) => total + item.price,
        0
      );

      await createOrder({
        products,
        totalAmount,
      });

      alert("Order Placed Successfully!");
    } catch (error) {
      console.log(error);
      alert("Failed to place order");
    }
  };

  return (
    <div>
      <h1>My Cart</h1>

      {cart.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          {cart.map((item) => (
            <div key={item._id}>
              <h2>{item.name}</h2>
              <p>₹ {item.price}</p>
              <hr />
            </div>
          ))}

          <button onClick={checkout}>Checkout</button>
        </>
      )}
    </div>
  );
};

export default Cart;