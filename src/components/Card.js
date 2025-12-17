import React from "react";

export default function Card(props) {

  let options = props.options;
  let priceOptions = Object.keys(options);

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
            src={props.imgSrc}
            alt="food"
            className="w-100 h-100"
            style={{ objectFit: "cover" }}
          />
        </div>

        {/* Card Body */}
        <div className="card-body d-flex flex-column">

          <h5 className="card-title fw-bold mb-1">
            {props.foodName}
          </h5>

          <p
            className="card-text lh-sm mb-2 border-bottom small"
            style={{ minHeight: "3em", maxHeight: "3em", overflowY: "auto" }}
          >
            {props.description}
          </p>

          {/* Controls */}
          <div className="mt-auto d-flex align-items-center gap-2">

            <select className="form-select form-select-sm bg-warning-subtle fw-semibold">
              {Array.from(Array(6), (_, i) => (
                <option key={i + 1} value={i + 1}>
                  {i + 1}
                </option>
              ))}
            </select>

            <select className="form-select form-select-sm bg-warning-subtle fw-semibold">
              {priceOptions.map((price, index) => (
                <option key={index} value={price.toLowerCase()}>
                  {price}
                </option>
              ))}
            </select>

            <span className="fw-semibold text-warning-emphasis text-nowrap">
              Total Price
            </span>

          </div>
        </div>
      </div>
    </div>
  );
}
