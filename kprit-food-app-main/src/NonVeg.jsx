import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { addToCart } from "./CartSlice";
import "./NonVeg.css";

const dishes = [
  { id: 101, name: "Chicken Biryani", price: 249, wiki: "Hyderabadi_biryani", desc: "Hyderabadi dum biryani with raita" },
  { id: 102, name: "Mutton Biryani", price: 349, wiki: "Biryani", desc: "Slow-cooked mutton and basmati rice" },
  { id: 103, name: "Chicken 65", price: 219, wiki: "Chicken_65", desc: "Spicy fried chicken with curry leaves" },
  { id: 104, name: "Butter Chicken", price: 279, wiki: "Butter_chicken", desc: "Creamy tomato gravy" },
  { id: 105, name: "Fish Fry", price: 259, wiki: "Fried_fish", desc: "Crisp masala-coated fish" },
  { id: 106, name: "Egg Curry", price: 169, wiki: "Egg_curry", desc: "Boiled eggs in onion-tomato gravy" },
];

export default function NonVeg() {
  const dispatch = useDispatch();
  const [images, setImages] = useState({});

  useEffect(() => {
    dishes.forEach(async (dish) => {
      try {
        const res = await fetch(
          `https://en.wikipedia.org/api/rest_v1/page/summary/${dish.wiki}`
        );
        const data = await res.json();
        setImages((old) => ({ ...old, [dish.id]: data.thumbnail?.source }));
      } catch (error) {
        console.log(error);
      }
    });
  }, []);

  return (
    <div className="nonveg">
      <h2>Non-Veg Dishes</h2>
      <div className="nonveg-grid">
        {dishes.map((dish) => (
          <div key={dish.id} className="nonveg-card">
            {images[dish.id] && <img src={images[dish.id]} alt={dish.name} />}
            <h3>{dish.name}</h3>
            <p>{dish.desc}</p>
            <p><strong>₹{dish.price}</strong></p>
            <button
              onClick={() => dispatch(addToCart({ ...dish, image: images[dish.id] }))}
            >
              Add to cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}