import React from "react";
import { useParams } from "react-router";
import useProducts from "../hooks/useProducts";

const ProductDetails = () => {
  const { id } = useParams();
  const { products, loading } = useProducts();
  const product = products.find((p) => String(p.id) === id);
  console.log(product);
  if (loading) return <p className="text-center">Loading......</p>;
  const {
    image,
    name,
    category,
    price,
    description,
    dimensions,
    material,
    stock,
  } = product;
  const handelAddToWishList = () => {
    const existingList = JSON.parse(localStorage.getItem("WishList"));
    console.log(existingList);
    let updateList = [];
    if (existingList) {
      const isDuplicate = existingList.some((p) => p.id === product.id);
      if (isDuplicate) return alert("alrade exjist");
      updateList = [...existingList, product];
    } else {
      updateList.push(product);
    }
    localStorage.setItem("WishList", JSON.stringify(updateList));
  };
  return (
    <div className=" lg:flex  gap-10   overflow-hidden border-rose-500 border space-y-8 bg-base-100  shadow-sm ">
      <figure className="bg-gray-200">
        <img
          src={image}
          alt="Shoes"
          className="mx-auto w-full max-h-90 p-5 hover:cursor-zoom-in transition-transform duration-300 hover:scale-105"
        />
      </figure>
      <div className="mt-10">
        <h2 className="text-xl font-bold">{name}</h2>
        <p>Category: {category}</p>
        <p>Description: {description}</p>
        <p>Dimensions: {dimensions}</p>
        <p>Material: {material}</p>
        <p>Price: {price}$</p>
        <p>
          Stock:{" "}
          {stock ? (
            <span className="text-green-600 font-medium">In Stock</span>
          ) : (
            <span className="text-red-600 font-medium">Out of Stock</span>
          )}
        </p>
        <div className="card-actions mt-5">
          <button onClick={handelAddToWishList} className="btn btn-outline">
            Add to WishList
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
