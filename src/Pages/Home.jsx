import React from "react";
import { Link } from "react-router";
import ProductCard from "../Components/ProductCard";
import useProducts from "../hooks/useProducts";

const Home = () => {
  const { products } = useProducts();
 
  const homeProducts = products.slice(0, 6);
  return (
    <div>
      <div className="flex justify-between items-center mb-6 px-2">
        <h1 className="text-3xl font-semibold">Featured Products</h1>
        <Link className="btn btn-outline" to="/products">
          See All Products
        </Link>
      </div>
      <div className="grid justify-items-center  grid-cols-1 lg:grid-cols-3 gap-5">
        {homeProducts.map((product) => (
          <ProductCard key={product.id} product={product}></ProductCard>
        ))}
      </div>
    </div>
  );
};

export default Home;
