import React, { useEffect, useState } from "react";
import axios from "axios";
import PaymentModal from "./PaymentModal";
import ReceiptModal from "./ReceiptModal";
import "./productPage.css";

function Products() {

  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [activeCategory, setActiveCategory] = useState("all");
  const [cart, setCart] = useState([]);

  const [showPayment, setShowPayment] = useState(false);
  const [showReceipt, setShowReceipt] = useState(false);
  const [orderData, setOrderData] = useState(null);

  useEffect(() => {

    Promise.all([
      axios.get("http://localhost:3000/api/products"),
      axios.get("http://localhost:3000/api/categories")
    ]).then(([pRes, cRes]) => {

      setProducts(pRes.data.allProducts);
      setCategories(["all", ...cRes.data.categories]);

    });

  }, []);

  const filteredProducts =
    activeCategory === "all"
      ? products
      : products.filter((p) => p.category === activeCategory);

  // ADD PRODUCT
  const addToCart = (product) => {

    setCart((prev) => {

      const exist = prev.find((i) => i._id === product._id);

      if (exist) {
        return prev.map((i) =>
          i._id === product._id ? { ...i, qty: i.qty + 1 } : i
        );
      }

      return [...prev, { ...product, qty: 1 }];
    });
  };

  const increment = (id) => {
    setCart((prev) =>
      prev.map((i) =>
        i._id === id ? { ...i, qty: i.qty + 1 } : i
      )
    );
  };

  const decrement = (id) => {

    setCart((prev) =>
      prev
        .map((i) =>
          i._id === id ? { ...i, qty: i.qty - 1 } : i
        )
        .filter((i) => i.qty > 0)
    );

  };

  const removeItem = (id) => {
    setCart((prev) => prev.filter((i) => i._id !== id));
  };

  const subtotal = cart.reduce(
    (sum, i) => sum + i.price * i.qty,
    0
  );

  const tax = subtotal * 0.1;
  const total = subtotal + tax;

  const confirmPayment = async () => {

    const order = {
      items: cart,
      subtotal,
      tax,
      total
    };

    const res = await axios.post(
      "http://localhost:3000/api/orders",
      order
    );

    setOrderData(res.data);
    setShowPayment(false);
    setShowReceipt(true);
    setCart([]);

  };

  return (
    <div className="pos-container">

      {/* CATEGORY */}
      <div className="category-sidebar">

        {categories.map((cat) => (
          <div
            key={cat}
            className={`category-item ${
              activeCategory === cat ? "active" : ""
            }`}
            onClick={() => setActiveCategory(cat)}
          >
            {cat.toUpperCase()}
          </div>
        ))}

      </div>

      {/* PRODUCTS */}
      <div className="product-section">

        <div className="product-grid">

          {filteredProducts.map((p) => (

            <div
              key={p._id}
              className="product-card"
              onClick={() => addToCart(p)}
            >

              <img
                src={`http://localhost:3000/${p.image}`}
                alt={p.productName}
              />

              <h4>{p.productName}</h4>
              <p>₹{p.price}</p>

            </div>

          ))}

        </div>

      </div>

      {/* ORDER PANEL */}
      <div className="order-panel">

        <h3>Order List</h3>

        {cart.map((item) => (

          <div key={item._id} className="order-item">

            <span>{item.productName}</span>

            <div>

              <button onClick={() => decrement(item._id)}>-</button>

              {item.qty}

              <button onClick={() => increment(item._id)}>+</button>

            </div>

            <span>₹{item.price * item.qty}</span>

            <button onClick={() => removeItem(item._id)}>x</button>

          </div>

        ))}

        <div className="summary">

          <p>Subtotal: ₹{subtotal}</p>
          <p>Tax: ₹{tax.toFixed(2)}</p>
          <h4>Total: ₹{total.toFixed(2)}</h4>

        </div>

        {/* PAYMENT BUTTON */}

        {cart.length > 0 && (

          <button
            className="payment-btn"
            onClick={() => setShowPayment(true)}
          >
            Payment
          </button>

        )}

      </div>

      {/* MODALS */}

      {showPayment && (
        <PaymentModal
          total={total}
          onClose={() => setShowPayment(false)}
          onConfirm={confirmPayment}
        />
      )}

      {showReceipt && (
        <ReceiptModal
          order={orderData}
          onClose={() => setShowReceipt(false)}
        />
      )}

    </div>
  );
}

export default Products;