import React from "react";

export default function CategorySlider({
  categories,
  foodItems,
  setSelectedCategory
}) {
  if (!categories || categories.length === 0) return null;

  return (
   <div className="category-slider-wrapper">
      <div className="category-scroll d-flex align-items-center">

        {/* 🔥 ALL FOOD OPTION */}
        <div
          className="category-item text-center"
          onClick={() => setSelectedCategory("")}
          style={{ cursor: "pointer" }}
        >
          <div className="category-img-wrapper">
            <img
              src="https://images.pexels.com/photos/70497/pexels-photo-70497.jpeg"
              alt="All Food"
            />
          </div>
          <p className="mt-2 fw-semibold small">All Food</p>
        </div>

        {/* 🔹 INDIVIDUAL CATEGORIES */}
        {categories.map((cat) => {
          const itemForImage = foodItems.find(
            (item) => item.CategoryName === cat.CategoryName
          );

          return (
            <div
              key={cat._id}
              className="category-item text-center"
              onClick={() => setSelectedCategory(cat.CategoryName)}
              style={{ cursor: "pointer" }}
            >
              <div className="category-img-wrapper">
                <img
                  src={itemForImage?.img || "https://via.placeholder.com/150"}
                  alt={cat.CategoryName}
                />
              </div>

              <p className="mt-2 fw-semibold small">
                {cat.CategoryName}
              </p>
            </div>
          );
        })}

      </div>
    </div>
  );
}
