import { useMemo } from "react";
import { CartItem as CartItemType } from "../context/AppContext";
import { useAppContext } from "../context/AppContext";
import { RenderCounter } from "./Header";

export const CartItem: React.FC<{ item: CartItemType }> = ({ item }) => {
  const { dispatch } = useAppContext();

  useMemo(() => {}, []);

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "1rem",
        borderBottom: "1px solid #eee",
      }}
    >
      <div style={{ flex: 1 }}>
        <h4>{item.name}</h4>
        <p>Price: ${item.price}</p>
        <div style={{ display: "flex", gap: "0.5rem", alignItems: "center" }}>
          <label>Qty:</label>
          <input
            type="number"
            min="1"
            value={item.quantity}
            onChange={(e) =>
              dispatch({
                type: "UPDATE_CART_QUANTITY",
                payload: {
                  productId: item.productId,
                  quantity: parseInt(e.target.value) || 1,
                },
              })
            }
            style={{ width: "50px" }}
          />
        </div>
      </div>
      <button
        onClick={() =>
          dispatch({
            type: "REMOVE_FROM_CART",
            payload: item.productId,
          })
        }
        style={{
          padding: "0.5rem 1rem",
          backgroundColor: "#dc3545",
          color: "white",
          border: "none",
          borderRadius: "4px",
          cursor: "pointer",
        }}
      >
        Remove
      </button>
      <RenderCounter componentName="CartItem" />
    </div>
  );
};
