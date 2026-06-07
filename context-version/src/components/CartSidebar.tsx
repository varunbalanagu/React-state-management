import { useMemo } from "react";
import { useAppContext } from "../context/AppContext";
import { CartItem } from "./CartItem";
import { RenderCounter } from "./Header";

export const CartSidebar: React.FC = () => {
  const { state } = useAppContext();

  useMemo(() => {}, []);

  const subtotal = state.cart.items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  if (!state.cart.isOpen) {
    return null;
  }

  return (
    <div
      style={{
        position: "fixed",
        right: 0,
        top: 0,
        height: "100vh",
        width: "300px",
        backgroundColor: "white",
        boxShadow: "-2px 0 5px rgba(0,0,0,0.2)",
        overflowY: "auto",
        zIndex: 1000,
      }}
    >
      <div style={{ padding: "1rem" }}>
        <h2>
          Cart <RenderCounter componentName="CartSidebar" />
        </h2>
        {state.cart.items.length === 0 ? (
          <p>Your cart is empty</p>
        ) : (
          <>
            {state.cart.items.map((item) => (
              <CartItem key={item.productId} item={item} />
            ))}
            <div style={{ padding: "1rem", borderTop: "2px solid #eee" }}>
              <h3>Subtotal: ${subtotal.toFixed(2)}</h3>
              <button
                style={{
                  width: "100%",
                  padding: "1rem",
                  backgroundColor: "#28a745",
                  color: "white",
                  border: "none",
                  borderRadius: "4px",
                  cursor: "pointer",
                  fontSize: "1rem",
                }}
              >
                Checkout
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};
