import React from "react";
import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

const SingleProduct = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [product, setProduct] = useState([]);
  const [isLoading, setIsLoading] = usestat(false);
  const [error, setError] = useState(null);

  const getProductById = async () => {
    setIsLoading(true);
    try {
      const res = await fetch(`http://localhost:5000/api/products/${id}`);
      if (!res.ok) {
        returns;
      }
      const data = await res.json();

      if (res.ok || data.success) {
        setProduct(data.product);
      }
      console.log("single product:", data.product);
    } catch (err) {
      setError("An internal error has occured", err.message);
    } finally {
      setIsLoading(false);
    }
  };
  return (
    <div>
      {product ? (
        <div className="bg-white shadow-xl rounded-2xl">
          <div className="relative ">
            <div className="h-75 ">
              <img
                src={image}
                alt="product-image"
                className="h-full w-full object-cover rounded-t-2xl"
              />
            </div>
            <p
              className={`${productStatusColor(stock)} absolute top-3 right-3 px-5 text-sm py-1 font-medium rounded-2xl`}
            >
              {productStatus}
            </p>
          </div>
          <div className="px-4 my-5 space-y-3">
            <div className="space-y-2">
              <p className="text-gray-600">{category}</p>
              <p className="text-lg font-medium text-gray-800">{name}</p>
              <div className="flex justify-between">
                <p className="text-xl font-semibold">${priceCents}</p>
                <p className="text-gray-600">Stock: {stock}</p>
              </div>
              <div className="flex gap-x-5">
                <div className="flex items-center">
                  <img src={ratingsImage} alt="" className="w-25" />
                </div>
                <p className="text-lg">{counts}</p>
              </div>
            </div>
            <div className="flex gap-x-3  px-2 h-12">
              <button className="flex justify-center items-center w-4/2 h-full text-teal-600 text-lg bg-teal-100 font-medium rounded-xl cursor-pointer">
                <LiaEdit size={25} className="" /> Edit
              </button>
              <button className="w-1/3 flex justify-center items-center bg-red-100 rounded-xl cursor-pointer">
                <RiDeleteBinLine size={20} className="text-red-600" />
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div>
          <p>No Product Selected</p>
          <button
          onClick={() => {
            navigate('/product')
          }}
          >Back</button>
        </div>
      )}
    </div>
  );
};

export default SingleProduct;
