import axios from "axios";
import React, { useState } from "react";
import { useEffect } from "react";

const MakeRequest = () => {
  const [products, setproducts] = useState([]);
  const [loading, setloading] = useState(true);
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await axios.get("https://dummyjson.com/products");

        console.log(response);
        console.log(response.data.products);
        setproducts(response.data.products);
        setloading(false);
      } catch (error) {
        console.log(error);
        setloading(false);
      }
    };
    fetchProducts();
  }, []);
  return (
    <div>
      {loading ? (
        // <div>Loading...</div>
        <div class="spinner-border" role="status">
          <span class="visually-hidden">Loading...</span>
        </div>
      ) : (
        <div className="d-flex gap-2 flex-wrap">
          {products.map((prod, index) => (
            <div className="card" style={{ width: "18rem" }} key={index}>
              <img src={prod.images[0]} className="card-img-top" alt="..." />
              <div className="card-body">
                <h5 className="card-title">{prod.title}</h5>
                <p className="card-text">{prod.description}</p>
                <div className="d-flex gap-2">
                  <button className="btn btn-dark">Buy</button>
                  <button className="btn btn-dark">Add to cart</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MakeRequest;
