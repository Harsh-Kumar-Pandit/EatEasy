import React from "react";

export default function CategorySlider({ categories }, props) {
  if (!categories || categories.length === 0) return null;

  return (
    <div className="container my-4">
      <div className="category-scroll d-flex align-items-center">
        {categories.map((cat) => (
          <div key={cat._id} className="category-item text-center">
            <div className="category-img-wrapper">
              <img
                src={props.imgSrc}
                alt={cat.CategoryName}
              />
            </div>
            <p className="mt-2 fw-semibold small">
              {cat.CategoryName}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
