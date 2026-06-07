import { useRef, useMemo } from "react";
import { useAppContext } from "../context/AppContext";

export const RenderCounter: React.FC<{ componentName: string }> = ({ componentName }) => {
  const renderCount = useRef(0);

  useMemo(() => {
    renderCount.current++;
  }, []);

  return (
    <small
      data-testid="render-count"
      style={{
        display: "inline-block",
        marginLeft: "0.5rem",
        fontSize: "0.75rem",
        color: "#888",
      }}
    >
      {renderCount.current}
    </small>
  );
};

export const Header: React.FC = () => {
  const { state } = useAppContext();

  return (
    <header
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "1rem",
        backgroundColor: state.ui.theme === "dark" ? "#333" : "#f5f5f5",
        color: state.ui.theme === "dark" ? "#fff" : "#000",
        borderBottom: "1px solid #ccc",
      }}
    >
      <div>
        <h1>🛒 Shopping Cart</h1>
        <RenderCounter componentName="Header" />
      </div>
      <div style={{ display: "flex", gap: "2rem" }}>
        <UserInfo />
        <CartItemCount />
        <ThemeSwitcher />
      </div>
    </header>
  );
};

export const UserInfo: React.FC = () => {
  const { state } = useAppContext();

  return (
    <div>
      {state.user.isLoggedIn ? (
        <p>👤 {state.user.name}</p>
      ) : (
        <p>Not logged in</p>
      )}
    </div>
  );
};

export const CartItemCount: React.FC = () => {
  const { state, dispatch } = useAppContext();
  const totalItems = state.cart.items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <button
      onClick={() => dispatch({ type: "TOGGLE_CART" })}
      style={{
        padding: "0.5rem 1rem",
        backgroundColor: "#007bff",
        color: "white",
        border: "none",
        borderRadius: "4px",
        cursor: "pointer",
      }}
    >
      🛒 {totalItems}
      <RenderCounter componentName="CartItemCount" />
    </button>
  );
};

export const ThemeSwitcher: React.FC = () => {
  const { state, dispatch } = useAppContext();

  return (
    <button
      onClick={() => {
        const newTheme = state.ui.theme === "light" ? "dark" : "light";
        dispatch({ type: "SET_THEME", payload: newTheme });
      }}
      style={{
        padding: "0.5rem 1rem",
        backgroundColor: "#6c757d",
        color: "white",
        border: "none",
        borderRadius: "4px",
        cursor: "pointer",
      }}
    >
      {state.ui.theme === "light" ? "🌙" : "☀️"}
    </button>
  );
};
