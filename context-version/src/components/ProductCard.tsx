import { useRef, useMemo, useState } from "react";
import { Product } from "../data/products";
import { useAppContext } from "../context/AppContext";
import { RenderCounter } from "./Header";

export const ProductCard: React.FC<{ product: Product }> = ({ product }) => {
  const { dispatch } = useAppContext();
  const [added, setAdded] = useState(false);

  const handleAddToCart = () => {
    dispatch({
      type: "ADD_TO_CART",
      payload: {
        productId: product.id,
        name: product.name,
        quantity: 1,
        price: product.price,
      },
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <div
      style={{
        border: "1px solid #ddd",
        borderRadius: "8px",
        padding: "1rem",
        textAlign: "center",
        backgroundColor: "white",
      }}
    >
      <div style={{ fontSize: "3rem" }}>{product.image}</div>
      <h3>{product.name}</h3>
      <p style={{ fontSize: "1.5rem", color: "#007bff" }}>${product.price}</p>
      <button
        onClick={handleAddToCart}
        style={{
          padding: "0.5rem 1rem",
          backgroundColor: added ? "#28a745" : "#007bff",
          color: "white",
          border: "none",
          borderRadius: "4px",
          cursor: "pointer",
        }}
      >
        {added ? "✓ Added" : "Add to Cart"}
      </button>
      <RenderCounter componentName="ProductCard" />
    </div>
  );
};
