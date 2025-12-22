import React, { useEffect, useRef, useState } from "react";
import { useCart, useDispatchCart } from "../ContextReducer";

export default function Card(props) {
  let dispatch = useDispatchCart();
  let data = useCart();
  let priceRef = useRef();

  let options = props.options;
  let priceOptions = Object.keys(options);

  const [qty, setQty] = useState(1);
  const [size, setSize] = useState("");

  let finalPrice = qty * parseInt(options[size]);

  const handleAddToCart = async () => {
    await dispatch({
      type: "ADD",
      id: props.foodItem._id,
      name: props.foodItem.name,
      price: finalPrice,
      qty: qty,
      size: size,
    });
    console.log(data);
  };

  useEffect(() => {
    setSize(priceRef.current.value);
  }, []);

  return (
    <div className="food-card h-100">

      {/* Image */}
      <div className="food-img-wrapper">
        <img
          src={props.foodItem.img}
          alt={props.foodItem.name}
          className="food-img"
        />
      </div>

      {/* Body */}
      <div className="food-body d-flex flex-column">

        <h5 className="fw-bold mb-1">{props.foodItem.name}</h5>

        <p className="text-muted small mb-2 food-desc">
          {props.description}
        </p>

        {/* Controls */}
        <div className="mt-auto d-flex align-items-center gap-2 flex-wrap">

          <select
            className="form-select form-select-sm food-select"
            onChange={(e) => setQty(parseInt(e.target.value))}
          >
            {Array.from(Array(6), (_, i) => (
              <option key={i + 1} value={i + 1}>
                {i + 1}
              </option>
            ))}
          </select>

          <select
            className="form-select form-select-sm food-select"
            ref={priceRef}
            onChange={(e) => setSize(e.target.value)}
          >
            {priceOptions.map((price, index) => (
              <option key={index} value={price}>
                {price}
              </option>
            ))}
          </select>

         <span className="fw-bold food-price">₹{finalPrice}</span>

        </div>

        <button
          className="btn btn-success w-100 mt-3 fw-semibold food-btn"
          onClick={handleAddToCart}
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}
