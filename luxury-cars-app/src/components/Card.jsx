import { useState } from "react";

const Card = ({ name, model, price, image }) => {

  const [quantity, setQuantity] = useState(0);

  const increment = () => {
    setQuantity(quantity + 1);
  };

  const decrement = () => {
    if (quantity > 0) {
      setQuantity(quantity - 1);
    }
  };

  return (
    <div className="card">

      <img src={image} alt={name} />

      <h2>{name}</h2>
      <p>{model}</p>
      <h3>{price}</h3>

      <div className="btn-container">
        <button onClick={decrement}>-</button>
        <span>{quantity}</span>
        <button onClick={increment}>+</button>
      </div>

    </div>
  );
};

export default Card;