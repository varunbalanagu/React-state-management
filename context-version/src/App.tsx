import { AppProvider } from "./context/AppContext";
import { Header } from "./components/Header";
import { ProductListPage } from "./components/ProductListPage";
import { CartSidebar } from "./components/CartSidebar";
import "./App.css";

function App() {
  return (
    <AppProvider>
      <div style={{ minHeight: "100vh" }}>
        <Header />
        <ProductListPage />
        <CartSidebar />
      </div>
    </AppProvider>
  );
}

export default App;
