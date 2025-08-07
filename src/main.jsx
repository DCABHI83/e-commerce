import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { AppProvider } from "./Context/ProductContext.jsx";
import { ProductProvider } from "./Context/ProductListContext.jsx";
import { CartProvider } from "./Context/CartContext.jsx";

createRoot(document.getElementById("root")).render(
  <AppProvider>
    <ProductProvider>
      <CartProvider>

    <App />
      </CartProvider>
    </ProductProvider>
  </AppProvider>
);
