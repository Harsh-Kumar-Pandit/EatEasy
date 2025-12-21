import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Card from "../components/Card";
import Carousal from "../components/Carousal";
import CategorySlider from "../components/CategorySlider"

export default function Home() {
  const [search, setSearch] = useState("");
  const [foodCat, setFoodCat] = useState([]);
  const [foodItems, setFoodItems] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("");


  const loadData = async () => {
    let response = await fetch("http://localhost:5000/api/foodData", {
      method: "POST",
      credentials: "include", 
      headers: {
        "Content-Type": "application/json",
      },
    });

    response = await response.json();
    setFoodItems(response[0]);
    setFoodCat(response[1]);
  };

  useEffect(() => {
    loadData();
  }, []);

  return (
    <div>

      <Carousal search={search} setSearch={setSearch} />

<div className="container mt-3">
  <CategorySlider categories={foodCat}  foodItems={foodItems} setSelectedCategory={setSelectedCategory}  />
  {foodCat.length > 0
    ? foodCat
        .filter(cat =>
           cat?.CategoryName &&
    (!selectedCategory || cat.CategoryName === selectedCategory) &&
    cat.CategoryName.toLowerCase().includes(search.toLowerCase())
        )
        .map((data) => (
          <div key={data._id} className="mb-5">

            {/* Category Title */}
            <div className="fs-3 m-3">
              {data.CategoryName}
            </div>
            <hr />

            {/* Cards Row */}
            <div className="row g-4">
              {foodItems
                .filter(
                  item => item.CategoryName === data.CategoryName
                )
                .map((item) => (
                  <div
                    key={item._id}
                    className="col-12 col-sm-6 col-md-4 col-lg-3"
                  >
                    <Card foodItem = {item}
                      options={item.options[0]}
                 
                    />
                  </div>
                ))}
            </div>

          </div>
        ))
    : ""}
</div>

<Footer />

    </div>
  );
}
