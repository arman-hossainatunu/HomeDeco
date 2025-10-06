import React, { useState } from "react";
import useProducts from "../hooks/useProducts";
import ProductCard from "../Components/ProductCard";

const Products = () => {
  const { products } = useProducts();
  const [search, setSearch] = useState("");
  const term = search.trim().toLocaleLowerCase();
  const searchProducts = term
    ? (products || []).filter((product) =>
        product.name.toLocaleLowerCase().includes(term)
      )
    : products || [];

  return (
    <div>
      <div className="flex justify-between items-center mb-6 px-2">
        <h1 className="text-3xl font-semibold">
          All Products{" "}
          <span className="text-sm text-gray-600">
            {" "}
            ({searchProducts.length})products Found.
          </span>
        </h1>
        <label>
          <input
            onChange={(e) => setSearch(e.target.value)}
            value={search}
            className="border px-2 rounded-md"
            type="search"
            placeholder="search"
          />
        </label>
      </div>

      {searchProducts.length > 0 ? (
        <div className="grid justify-items-center grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {searchProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        // 🟢 Product Not Found Message
        <div className="text-center text-red-500 text-lg font-medium mt-10">
          No products found matching "{search}"
        </div>
      )}
    </div>
  );
};

export default Products;
