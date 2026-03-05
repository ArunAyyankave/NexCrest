import React from "react";

function ReceiptModal({ order, onClose }) {

  if (!order) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="modal-overlay">

      <div className="modal receipt">

        <h2>Receipt</h2>

        {order.items.map((item) => (

          <div key={item._id} className="receipt-row">

            <span>{item.productName}</span>

            <span>{item.qty} × ₹{item.price}</span>

            <span>₹{item.price * item.qty}</span>

          </div>

        ))}

        <hr />

        <p>Subtotal: ₹{order.subtotal}</p>
        <p>Tax: ₹{order.tax}</p>
        <h3>Total: ₹{order.total}</h3>

        <div className="modal-actions">

          <button onClick={handlePrint}>
            Print Receipt
          </button>

          <button onClick={onClose}>
            Close
          </button>

        </div>

      </div>

    </div>
  );
}

export default ReceiptModal;