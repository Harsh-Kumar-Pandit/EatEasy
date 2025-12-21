import React, { useEffect, useRef, useState } from "react";
import { useCart, useDispatchCart } from "./ContextReducer";

export default function Card(props) {

  let dispatch = useDispatchCart();
  let data = useCart();
  let priceRef = useRef();
  let options = props.options;
  let priceOptions = Object.keys(options);
  // let foodItem = props.item;
  const [qty, setQty] = useState(1);
  const [size, setSize] = useState("")
  const handleAddToCart = async () => {
    await dispatch({type: "ADD", id:props.foodItem._id, name: props.foodItem.name, price: finalPrice, qty: qty, size: size})
    console.log(data);
  }
  let finalPrice = qty * parseInt(options[size]);
  useEffect(() => {
    setSize(priceRef.current.value)
  }, [])
  return (
    <div className="col-12 col-sm-6 col-md-4 col-lg-3">
    <div
        className="card mt-4 shadow-sm border-0 rounded-4"
        style={{ width: "18rem", maxHeight: "370px" }}
      >

        {/* Image */}
        <div
          className="overflow-hidden rounded-top"
          style={{ height: "200px" }}
        >
          <img
            src={props.foodItem.img}
            alt="food"
            className="w-100 h-100"
            style={{ objectFit: "cover" }}
          />
        </div>

        {/* Card Body */}
        <div className="card-body d-flex flex-column">

          <h5 className="card-title fw-bold mb-1">
            {props.foodItem.name}
          </h5>

          <p
            className="card-text lh-sm mb-2 border-bottom small"
            style={{ minHeight: "3em", maxHeight: "3em", overflowY: "auto" }}
          >
            {props.description}
          </p>

          {/* Controls */}
          <div className="mt-auto d-flex align-items-center gap-2">

            <select className="form-select form-select-sm bg-warning-subtle fw-semibold" onChange={(e) => setQty(e.target.value)}>
              {Array.from(Array(6), (_, i) => (
                <option key={i + 1} value={i + 1}>
                  {i + 1}
                </option>
              ))}
            </select>

            <select className="form-select form-select-sm bg-warning-subtle fw-semibold" ref={priceRef} onChange={(e) => setSize(e.target.value)}>
              {priceOptions.map((price, index) => (
                <option key={index} value={price.toLowerCase()}>
                  {price}
                </option>
              ))}
            </select>

            <span className="fw-semibold text-warning-emphasis text-nowrap">
              ₹{finalPrice}/-
            </span>

          </div>
          <hr />
          <button className="btn btn-success justify-center ms-2" onClick={handleAddToCart}>Add to cart</button>
        </div>
      </div>
    </div>
  );
}
