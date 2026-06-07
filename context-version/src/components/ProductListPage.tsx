import { useMemo } from "react";
import { PRODUCTS } from "../data/products";
import { ProductCard } from "./ProductCard";
import { RenderCounter } from "./Header";

export const ProductListPage: React.FC = () => {
  useMemo(() => {}, []);

  return (
    <div style={{ padding: "2rem" }}>
      <h2>
        Products <RenderCounter componentName="ProductListPage" />
      </h2>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: "2rem",
        }}
      >
        {PRODUCTS.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};
