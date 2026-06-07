import React, { createContext, useReducer, ReactNode } from "react";

export interface CartItem {
  productId: string;
  name: string;
  quantity: number;
  price: number;
}

export interface AppState {
  cart: {
    items: CartItem[];
    isOpen: boolean;
  };
  user: {
    name: string;
    isLoggedIn: boolean;
  };
  ui: {
    theme: "light" | "dark";
    notification: { message: string; type: string } | null;
  };
}

export type AppAction =
  | { type: "ADD_TO_CART"; payload: CartItem }
  | { type: "REMOVE_FROM_CART"; payload: string }
  | { type: "UPDATE_CART_QUANTITY"; payload: { productId: string; quantity: number } }
  | { type: "TOGGLE_CART" }
  | { type: "SET_USER"; payload: { name: string; isLoggedIn: boolean } }
  | { type: "SET_THEME"; payload: "light" | "dark" }
  | { type: "SET_NOTIFICATION"; payload: { message: string; type: string } | null };

const initialState: AppState = {
  cart: {
    items: [],
    isOpen: false,
  },
  user: {
    name: "John Doe",
    isLoggedIn: true,
  },
  ui: {
    theme: "light",
    notification: null,
  },
};

const appReducer = (state: AppState, action: AppAction): AppState => {
  switch (action.type) {
    case "ADD_TO_CART": {
      const existingItem = state.cart.items.find(
        (item) => item.productId === action.payload.productId
      );
      if (existingItem) {
        return {
          ...state,
          cart: {
            ...state.cart,
            items: state.cart.items.map((item) =>
              item.productId === action.payload.productId
                ? { ...item, quantity: item.quantity + action.payload.quantity }
                : item
            ),
          },
        };
      }
      return {
        ...state,
        cart: {
          ...state.cart,
          items: [...state.cart.items, action.payload],
        },
      };
    }
    case "REMOVE_FROM_CART":
      return {
        ...state,
        cart: {
          ...state.cart,
          items: state.cart.items.filter(
            (item) => item.productId !== action.payload
          ),
        },
      };
    case "UPDATE_CART_QUANTITY":
      return {
        ...state,
        cart: {
          ...state.cart,
          items: state.cart.items.map((item) =>
            item.productId === action.payload.productId
              ? { ...item, quantity: action.payload.quantity }
              : item
          ),
        },
      };
    case "TOGGLE_CART":
      return {
        ...state,
        cart: {
          ...state.cart,
          isOpen: !state.cart.isOpen,
        },
      };
    case "SET_USER":
      return {
        ...state,
        user: action.payload,
      };
    case "SET_THEME":
      return {
        ...state,
        ui: {
          ...state.ui,
          theme: action.payload,
        },
      };
    case "SET_NOTIFICATION":
      return {
        ...state,
        ui: {
          ...state.ui,
          notification: action.payload,
        },
      };
    default:
      return state;
  }
};

export const AppContext = createContext<{
  state: AppState;
  dispatch: React.Dispatch<AppAction>;
} | null>(null);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(appReducer, initialState);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = React.useContext(AppContext);
  if (!context) {
    throw new Error("useAppContext must be used within AppProvider");
  }
  return context;
};
