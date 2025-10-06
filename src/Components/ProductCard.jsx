import React from "react";
import { Link } from "react-router";

const ProductCard = ({ product }) => {
  const { image, name, category, price ,id} = product || {};
  return (
    <div className="card border-rose-500 border bg-base-100 w-96 shadow-sm hover:scale-105 transition">
      <figure className="bg-gray-200">
        <img src={image} alt="Shoes" className="max-h-[382px] p-5 " />
      </figure>
      <div className="card-body">
        <h2 className="card-title">{name}</h2>
        <p>{category}</p>
        <p>${price}</p>
        <div className="card-actions justify-end">
          <Link className="btn btn-outline" to={`/product/${id}`}>
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
