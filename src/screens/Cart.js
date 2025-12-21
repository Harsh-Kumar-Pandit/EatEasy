import React from "react";
import { useCart, useDispatchCart } from "../ContextReducer";

export default function Cart() {
  const cart = useCart();
  const dispatch = useDispatchCart();

  const totalPrice = cart.reduce(
    (sum, item) => sum + item.price,
    0
  );

  if (cart.length === 0) {
    return (
      <div className="container mt-5 pt-5 text-center">
        <h3 className="fw-bold text-danger">Your Cart is Empty 🛒</h3>
        <p className="text-muted">Add some delicious food!</p>
      </div>
    );
  }

  return (
    <div className="container mt-5 pt-5">

      {/* Header */}
      <div className="text-center mb-5">
        <h2 className="fw-bold text-danger">Your Cart</h2>
        <p className="text-muted">Review your selected delicious items</p>
      </div>

      {/* Cart Card */}
      <div className="card shadow-lg border-0 rounded-4">
        <div className="card-body p-0">

          <div className="table-responsive">
            <table className="table align-middle text-center mb-0">
              <thead className="table-dark">
                <tr>
                  <th>#</th>
                  <th className="text-start">Item</th>
                  <th>Size</th>
                  <th>Qty</th>
                  <th>Price</th>
                  <th></th>
                </tr>
              </thead>

              <tbody>
                {cart.map((item, index) => (
                  <tr key={index}>
                    <td>{index + 1}</td>
                    <td className="text-start fw-semibold">
                      {item.name}
                    </td>
                    <td>
                      <span className="badge bg-warning text-dark">
                        {item.size}
                      </span>
                    </td>
                    <td>{item.qty}</td>
                    <td className="fw-semibold">₹{item.price}</td>
                    <td>
                      <button
                        className="btn btn-sm btn-outline-danger"
                        onClick={() =>
                          dispatch({ type: "REMOVE", index })
                        }
                      >
                        Remove
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>

            </table>
          </div>

        </div>
      </div>

      {/* Summary */}
      <div className="card shadow-sm border-0 rounded-4 mt-4">
        <div className="card-body d-flex justify-content-between align-items-center">
          <h4 className="fw-bold mb-0">
            Total: <span className="text-danger">₹{totalPrice}</span>
          </h4>
          <button className="btn btn-danger btn-lg px-4">
            Checkout
          </button>
        </div>
      </div>

    </div>
  );
}
