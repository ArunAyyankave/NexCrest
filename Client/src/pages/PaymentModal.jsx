import React from "react";

function PaymentModal({ total, onClose, onConfirm }) {

  return (
    <div className="modal-overlay">

      <div className="modal">

        <h2>Payment</h2>

        <p>Total Amount</p>

        <h1>₹{total.toFixed(2)}</h1>

        <div className="modal-actions">

          <button onClick={onClose}>Cancel</button>

          <button onClick={onConfirm}>
            Confirm Payment
          </button>

        </div>

      </div>

    </div>
  );
}

export default PaymentModal;