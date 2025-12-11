import React from "react";
import "./Menu.css";

// Importing images
import Breakfast1 from "../assets/Breakfast1.jpg";
import Breakfast2 from "../assets/Breakfast2.jpg";
import Breakfast3 from "../assets/Breakfast3.jpg";
import Breakfast4 from "../assets/Breakfast4.jpg";
import Breakfast5 from "../assets/Breakfast5.jpg";
import Breakfast6 from "../assets/Breakfast6.jpg";
import Breakfast7 from "../assets/Breakfast7.jpg";

import Starter1 from "../assets/Starter1.jpg";
import Starter2 from "../assets/Starter2.jpg";
import Starter3 from "../assets/Starter3.jpg";
import Starter4 from "../assets/Starter4.jpg";
import Starter5 from "../assets/Starter5.jpg";
import Starter6 from "../assets/Starter6.jpg";
import Starter7 from "../assets/Starter7.jpg";
import Starter8 from "../assets/Starter8.jpg";
import Starter9 from "../assets/Starter9.jpg";
import Starter10 from "../assets/Starter10.jpg";

import Lunch1 from "../assets/Lunch1.jpg";
import Lunch2 from "../assets/Lunch2.jpg";
import Lunch3 from "../assets/Lunch3.jpg";
import Lunch4 from "../assets/Lunch4.jpg";
import Lunch5 from "../assets/Lunch5.jpg";
import Lunch6 from "../assets/Lunch6.jpg";
import Lunch7 from "../assets/Lunch7.jpg";
import Lunch8 from "../assets/Lunch8.jpg";
import Lunch9 from "../assets/Lunch9.jpg";
import Lunch10 from "../assets/Lunch10.jpg";

import Dessert1 from "../assets/Dessert1.jpg";
import Dessert2 from "../assets/Dessert2.jpg";
import Dessert3 from "../assets/Dessert3.jpg";
import Dessert4 from "../assets/Dessert4.jpg";
import Dessert5 from "../assets/Dessert5.jpg";
import Dessert6 from "../assets/Dessert6.jpg";
import Dessert7 from "../assets/Dessert7.jpg";

import FastFood1 from "../assets/FastFood1.jpg";
import FastFood2 from "../assets/FastFood2.jpg";
import FastFood3 from "../assets/FastFood3.jpg";
import FastFood4 from "../assets/FastFood4.jpg";
import FastFood5 from "../assets/FastFood5.jpg";
import FastFood6 from "../assets/FastFood6.jpg";
import FastFood7 from "../assets/FastFood7.jpg";

// Food Categories
const categories = [
  { title: "Breakfast", items: [
    { id: 1, name: "Idly", price: "$5", image: Breakfast1 },
    { id: 2, name: "Dosa", price: "$6", image: Breakfast2 },
    { id: 3, name: "French Toast", price: "$5", image: Breakfast3 },
    { id: 4, name: "Upma", price: "$6", image: Breakfast4 },
    { id: 5, name: "Puri", price: "$7", image: Breakfast5 },
    { id: 6, name: "Vada", price: "$4", image: Breakfast6 },
    { id: 7, name: "Smoothie Bowl", price: "$8", image: Breakfast7 }
  ]},
  { title: "Starters", items: [
    { id: 1, name: "Paneer Tikka", price: "$5", image: Starter1 },
    { id: 2, name: "Veg Cutlet", price: "$5", image: Starter2 },
    { id: 3, name: "Chilli Potato", price: "$5", image: Starter3 },
    { id: 4, name: "Chilli Chicken", price: "$5", image: Starter4 },
    { id: 5, name: "Chicken Popcorn", price: "$5", image: Starter5 },
    { id: 6, name: "Chicken Wings", price: "$5", image: Starter6 },
    { id: 7, name: "Gobi", price: "$5", image: Starter7 },
    { id: 8, name: "Chicken Majestic", price: "$5", image: Starter8 },
    { id: 9, name: "Chicken Drumsticks", price: "$5", image: Starter9 },
    { id: 10, name: "Loose Prawns", price: "$5", image: Starter10 },
  ]},
  { title: "Lunch", items: [
    { id: 1, name: "Veg Thali", price: "$5", image: Lunch1 },
    { id: 2, name: "Gosht Biryani", price: "$5", image: Lunch2 },
    { id: 3, name: "Prawn Biryani", price: "$5", image: Lunch3 },
    { id: 4, name: "Mutton Biryani", price: "$5", image: Lunch4 },
    { id: 5, name: "Mandi", price: "$5", image: Lunch5 },
    { id: 6, name: "Chicken Biryani", price: "$5", image: Lunch6 },
    { id: 7, name: "Paneer Biryani", price: "$5", image: Lunch7 },
    { id: 8, name: "Curd Rice", price: "$5", image: Lunch8 },
    { id: 9, name: "Sambar Rice", price: "$5", image: Lunch9 },
    { id: 10, name: "Jeera Rice", price: "$5", image: Lunch10 },
  ]},
  { title: "Desserts", items: [
    { id: 1, name: "Donut", price: "$5", image: Dessert1 },
    { id: 2, name: "Fruit Salad", price: "$5", image: Dessert2 },
    { id: 3, name: "Macaron", price: "$5", image: Dessert3 },
    { id: 4, name: "Brownie", price: "$5", image: Dessert4 },
    { id: 5, name: "Mousse", price: "$5", image: Dessert5 },
    { id: 6, name: "Cake", price: "$5", image: Dessert6 },
    { id: 7, name: "Cupcake", price: "$5", image: Dessert7 },
  ]},
  { title: "Fast Food", items: [
    { id: 1, name: "Noodles", price: "$5", image: FastFood1 },
    { id: 2, name: "Pizza", price: "$5", image: FastFood2 },
    { id: 3, name: "Pani Puri", price: "$5", image: FastFood3 },
    { id: 4, name: "Manchurian", price: "$5", image: FastFood4 },
    { id: 5, name: "French Fries", price: "$5", image: FastFood5 },
    { id: 6, name: "Fried Rice", price: "$5", image: FastFood6 },
    { id: 7, name: "Burger", price: "$5", image: FastFood7 },
  ]},
];

const Menu = () => {
  return (
    <div className="menu-container">
      <h1 className="menu-title">Our Delicious Menu</h1>
      {categories.map((category) => (
        <div key={category.title} className="menu-category">
          <h2>{category.title}</h2>
          <div className="menu-grid">
            {category.items.map((item) => (
              <div key={item.id} className="menu-item">
                <img src={item.image} alt={item.name} className="menu-image" />
                <h3>{item.name}</h3>
                <p>{item.price}</p>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};


export default Menu;
