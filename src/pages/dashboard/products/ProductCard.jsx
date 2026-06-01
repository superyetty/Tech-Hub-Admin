import { useState } from "react";
import { LiaEdit } from "react-icons/lia";
import { RiDeleteBinLine } from "react-icons/ri";
import { useNavigate } from "react-router-dom";
import UpdateProduct from "./UpdateProduct";
import { useAdmin } from "../../../components/ShopContext/AdminContext";

const ProductCard = ({
  id,
  image,
  category,
  name,
  priceCents,
  stars,
  counts,
  stock,
  // deleteProduct,
  handleDelete,
  onUpdated,
}) => {
  const navigate = useNavigate();
  const { deleteProductById, fetchProducts } = useAdmin();
  const [isLoading, setIsLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);

  const ratingsImage = `ratings/rating-${stars * 10}.png`;
  const productStatus =
    stock === 0 ? "Out of Stock" : stock <= 10 ? "Low in Stock" : "In Stock";

  const handleUpdateProduct = (id) => {
    setShowModal(true);
    localStorage.setItem(
      "product",
      JSON.stringify({ id, image, category, name, priceCents, stock }),
    );
  };

  const productStatusColor = (stock) => {
    return stock === 0
      ? "bg-red-100 text-red-800"
      : stock <= 10
        ? "bg-yellow-100 text-yellow-800"
        : "bg-green-100 text-green-800";
  };
  // const handleNavigate = (id) => {
  //   navigate(`/update/${id}`);
  //   localStorage.setItem(
  //     "product",
  //     JSON.stringify({ id, image, category, name, priceCents, stock }),
  //   );
  // };

  return (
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
          <button
            onClick={() => {
              handleUpdateProduct(id);
              // handleNavigate(id);
            }}
            className="flex justify-center items-center w-4/2 h-full text-teal-600 text-lg bg-teal-100 font-medium rounded-xl cursor-pointer"
          >
            <LiaEdit size={25} className="" /> Edit
          </button>
          <button
            onClick={
              () => {
                handleDelete(id);
              }
            }
            className="w-1/3 flex justify-center items-center bg-red-100 rounded-xl cursor-pointer"
          >
            <RiDeleteBinLine size={20} className="text-red-600" />
          </button>
        </div>
        {showModal && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <UpdateProduct setShowModal={setShowModal} onUpdated={onUpdated} />
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductCard;
