import { FiPlus } from "react-icons/fi";
import { CiSearch } from "react-icons/ci";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import AddProduct from "./AddProduct";
import ProductCard from "./ProductCard";
import { useAdmin } from "../../../components/ShopContext/AdminContext";

const Products = () => {
  const navigate = useNavigate();
  const { fetchProducts, deleteProductById } = useAdmin();
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);

  const handleAddProduct = () => {
    setShowModal(true);
  };

  useEffect(() => {
    getAllProducts();
  }, []);

  const getAllProducts = async () => {
    setIsLoading(true);
    const res = await fetchProducts();

    if (res.success) {
      setProducts(res.products);
      setIsLoading(false);
    }
  };

  const handleDelete = async (id) => {
    setIsLoading(true);
    const res = await deleteProductById(id);
    if (res.success) {
      getAllProducts();
      navigate("/products");
    }
    setIsLoading(false);
  };

  return (
    <div className="p-5 space-y-10 mt-10">
      <div className="flex flex-col lg:flex-row gap-5 justify-between">
        <div className="flex items-center gap-x-2 lg:w-130 sm:w-full border border-gray-300 rounded-xl pl-4 text-lg">
          <CiSearch size={25} className="text-gray-400" />
          <input
            type="text"
            placeholder="Search products..."
            className="h-14 w-full  outline-0"
          />
        </div>

        <button
          onClick={() => {
            handleAddProduct();
          }}
          className="flex items-center justify-center gap-x-3  lg:w-55 h-14 rounded-xl text-xl bg-linear-to-r from-teal-600 to-pink-600 text-white cursor-pointer"
        >
          <span>
            <FiPlus size={25} />
          </span>
          Add Product
        </button>
      </div>
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <AddProduct setShowModal={setShowModal} />
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 ">
        {products.map((product) => {
          return (
            <ProductCard
              key={product._id}
              id={product._id}
              image={product.image}
              name={product.name}
              priceCents={product.priceCents}
              stars={product.rating.stars}
              counts={product.rating.counts}
              stock={product.stock}
              category={product.category}
              showModal={showModal}
              handleDelete={handleDelete}
              onUpdated={getAllProducts}
            />
          );
        })}
      </div>
    </div>
  );
};

export default Products;
