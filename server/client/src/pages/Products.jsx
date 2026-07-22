import { useEffect, useState, useContext } from "react";
import { getProducts } from "../services/productService";

import { CartContext } from "../context/CartContext";
import { Link } from "react-router-dom";

const Products = () => {
  const [products, setProducts] = useState([]);

  const { cart, addToCart } = useContext(CartContext);

  console.log("Cart:", cart);

  useEffect(() => {
    fetchProducts();
  }, []);


  const fetchProducts = async () => {
    try {
      const data = await getProducts();
      setProducts(data);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div>
      <h1>Products</h1>
<Link to="/cart">
  <button>Go to Cart 🛒</button>
</Link>

<br />
<br />
      {products.map((product) => (
        <div key={product._id}>
          <h2>{product.name}</h2>

          <p>{product.description}</p>

          <p>₹ {product.price}</p>
               <button
  onClick={() => {
    console.log("Clicked:", product);
    addToCart(product);
  }}
>
  Add to Cart
</button>
          <hr />
        </div>
      ))}
    </div>
  );
};

export default Products;