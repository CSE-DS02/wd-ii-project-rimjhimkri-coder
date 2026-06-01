import React, { useState } from "react";
import "./App.css";

import headphones from "./headphones.jpg";
import watch from "./smartwatch.jpg";
import laptop from "./laptop.jpg";
import mobile from "./mobile.png";
import camera from "./camera.jpg";
import waterbottle from "./water bottle.jpg";
import saree from "./saree.jpg";
import dress from "./dress.jpg";
import tshirt from "./tshirt.jpg";
import cup from "./cup.jpg";
import diary from "./diary.jpg";
import clutcher from "./clutcher.jpg";
import earpods from "./earpods.jpg";
import suitcase from "./suitcase.jpg";
import shoes from "./shoes.jpg";
import haircarecombo from "./hair care combo.jpg";
import mixergrinder from "./mixer grinder.jpg";
import ac from "./ac.jpg";
import refrigerator from "./refrigerator.jpg";
import pikachu from "./pikachu.jpg";



function App() {
  const [search, setSearch] = useState("");
  const [cartCount, setCartCount] = useState(0);

  const products = [
    {
      id: 1,
      name: "Wireless Headphones",
      price: "₹2,499",
      image: headphones,
    },
    {
      id: 2,
      name: "Smart Watch",
      price: "₹4,999",
      image: watch,
    },
    {
      id: 3,
      name: "Laptop",
      price: "₹55,999",
      image: laptop,
    },
    {
      id: 4,
      name: "Mobile",
      price: "₹79,999",
      image: mobile,
    },
    {
      id: 5,
      name: "Camera",
      price: "₹14,999",
      image: camera,
    },
    {
      id: 6,
      name: "Water bottle",
      price: "₹499",
      image : waterbottle,
    },
    {
      id: 7,
      name: "Saree",
      price: "₹1,499",
      image : saree,
    },
    {
      id: 8,
      name: "Dress",
      price: "₹799",
      image : dress,
    },
    {
      id: 9,
      name: "Tshirt",
      price: "₹599",
      image : tshirt,
    },
    {
      id: 10,
      name: "Cup",
      price: "₹299",
      image : cup,
    },
    {
      id: 11,
      name: "Diary",
      price: "₹599",
      image : diary,
    },
    {
      id: 12,
      name: "Clutcher",
      price: "₹199",
      image : clutcher,
    },
    {
      id: 13,
      name: "Earpods",
         price: "₹1,499",
         image : earpods,
    },
    {
      id: 14,
      name: "Pikachu keychain",
      price: "₹299",
      image : pikachu,
    },
    {
      id: 15,
      name: "Suitcase",
      price: "₹2,999",
      image : suitcase,
    },
    {
      id: 16,
      name: "Shoes",
      price: "₹599",
      image : shoes,
    },
    {
      id: 17,
      name: "Hair Care Combo",
      price: "₹999",
      image : haircarecombo,
    },
    {
      id: 18,
      name: "Mixer Grinder",
      price: "₹1,999",
      image : mixergrinder,
    },
        {
      id: 19,
      name: "Air Conditioner",
      price: "₹49,999",
      image : ac,
    },
        {
      id: 20,
      name: "Refrigerator",
      price: "₹79,999",
      image : refrigerator,
    },
    


  ];

  const filteredProducts = products.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  const addToCart = () => {
    setCartCount(cartCount + 1);
  };

  return (
    <div>
      {/* Navbar */}
      <div className="navbar">
        <h2>Amazon Clone</h2>

        <input
          type="text"
          placeholder="Search products"
          className="search-box"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <div>
          <span className="account">Account</span>
          <span>Cart 🛒 ({cartCount})</span>
        </div>
      </div>

      {/* Banner */}
      <div className="banner">
        Welcome to Amazon Clone
      </div>

      {/* Products */}
      <div className="product-grid">
        {filteredProducts.map((item) => (
          <div key={item.id} className="product-card">
            <img
              src={item.image}
              alt={item.name}
              className="product-image"
            />

            <h3>{item.name}</h3>

            <p className="price">{item.price}</p>

            <button
              className="cart-btn"
              onClick={addToCart}
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div className="footer">
        <div className="footer-links">
          <p>Become a Seller</p>
          <p>Advertise Your Products</p>
          <p>Gift Cards</p>
          <p>Help Center</p>
          <p>Contact Us</p>
        </div>

        <div className="footer-bottom">
          © 2026 Amazon Clone
        </div>
      </div>
    </div>
  );
}

export default App;