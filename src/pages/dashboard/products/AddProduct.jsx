import { useState } from "react";
import { useForm } from "react-hook-form";
import { LiaTimesSolid } from "react-icons/lia";
import { useNavigate } from "react-router-dom";

const AddProduct = ({ setShowModal }) => {
  const navigate = useNavigate();
  const categories = [
    "Technology",
    "Clothing",
    "Foot Wears",
    "Gadgets",
    "Gaming",
    "Foods",
    "Drink",
  ];

  const defaultValues = {
    image: "",
    name: "",
    priceCents: "",
    category: "",
    stock: "",
    productUrl: "",
  };
  const [categorySelected, setCategorySelected] = useState("");
  const [previewImages, setPreviewImages] = useState([]);
  const [imageUpLoading, setImageUpLoading] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const { register, handleSubmit, formState } = useForm({ defaultValues });
  const { errors } = formState;

  const handleImageChange = async (e) => {
    setError(null);

    const files = Array.from(e.target.files);
    const imageData = new FormData();
    files.map((file) => {
      imageData.append("files", file);
      return URL.createObjectURL(file);
    });

    setImageUpLoading(true);

    try {
      const res = await fetch(`${import.meta.env.VITE_API_BASE_URL}/upload`, {
        method: "POST",
        body: imageData,
      });
      const data = await res.json();
      console.log("formdata:", data);
      setImageUpLoading(false);
      setPreviewImages([...previewImages, ...data.image]);
      e.target.value = "";
    } catch (err) {
      setError(err.message);
    } finally {
      // setIsLoading(false);
      setImageUpLoading(false);
      setError(null);
    }
  };

  const handleRemoveImage = (id) => {
    const updatedImage = setPreviewImages((prev) =>
      prev.filter((img) => img.public_id !== id),
    );

    if (updatedImage.length === 0) {
      setError("Please upload atleast one product image");
    }

    return updatedImage;
  };

  const onSubmit = async (formData) => {
    if (previewImages.length === 0) {
      setError("Please upload atleast one product image");
      return;
    }
    try {
      setIsLoading(true);
      const res = await fetch("http://localhost:5000/api/create-product", {
        method: "POST",
        headers: {
          "content-type": "application/json",
        },
        body: JSON.stringify({
          image: previewImages.map((img) => img.url),
          name: formData.name,
          priceCents: formData.priceCents,
          stock: formData.stock,
          category: formData.category,
        }),
      });
      const data = await res.json();
      console.log("data:", data);

      if (!res.ok || !data.success) {
        setError(data.message || "Failed to create product");
        return;
      }

      if (data.success || res.ok) {
        if (typeof setShowModal === "function") {
          setShowModal(false);
        }
        navigate("/products");
      }
    } catch (err) {
      setError("An unknown error has occured", err.message);
    } finally {
      setIsLoading(false);
    }
  };
  return (
    <div className="bg-white rounded-2xl p-6 max-w-1/2 w-full max-h-[90vh] overflow-y-auto">
      <div className="flex justify-between items-center mb-10">
        <h2 className="text-3xl font-medium">Add New Product</h2>
        <LiaTimesSolid
          onClick={() => {
            if (typeof setShowModal === "function") {
              setShowModal(false);
              return;
            }
            navigate("/products");
          }}
          size={30}
          className="text-gray-500 cursor-pointer"
        />
      </div>
      <form
        action=""
        onSubmit={handleSubmit(onSubmit)}
        className="flex flex-col gap-y-5"
      >
        <div className=" flex flex-col gap-y-3">
          <label htmlFor="name" className="font-semibold text-lg text-gray-600">
            Product Name
          </label>
          <input
            {...register("name", {
              required: "Field cannot be empty",
            })}
            type="text"
            placeholder="Enter product name"
            className="h-13 pl-3 text-lg  rounded-xl border outline-0 border-gray-300"
          />
          {errors.name && (
            <p className="text-red-500 text-sm">{errors.name.message}</p>
          )}
        </div>

        <div className="grid grid-cols-2 gap-x-5">
          <div className="h- 13 flex flex-col gap-y-3 ">
            <label
              htmlFor="name"
              className="font-semibold text-lg text-gray-600"
            >
              Price
            </label>
            <input
              {...register("priceCents", {
                required: "Field cannot be empty",
              })}
              type="number"
              placeholder="0"
              className="h-13 pl-3 text-lg  rounded-xl border outline-0 border-gray-300"
            />
            {errors.priceCents && (
              <p className="text-red-500 text-sm">
                {errors.priceCents.message}
              </p>
            )}
          </div>
          <div className="h- 13 flex flex-col gap-y-3 ">
            <label
              htmlFor="name"
              className="font-semibold text-lg text-gray-600"
            >
              Stock
            </label>
            <input
              {...register("stock", {
                required: "Field cannot be empty",
              })}
              type="number"
              placeholder="0"
              className="h-13 pl-3 text-lg  rounded-xl border outline-0 border-gray-300"
            />
            {errors.stock && (
              <p className="h-10 text-red-500 text-sm">
                {errors.stock.message}
              </p>
            )}
          </div>
        </div>
        <div className="space-y-5">
          <div>
            <div className="h- 13 flex flex-col gap-y-3 ">
              <label
                htmlFor="name"
                className="font-semibold text-lg text-gray-600"
              >
                Product Image
              </label>
              <input
                type="file"
                name="image"
                id="image"
                onChange={handleImageChange}
                placeholder="Enter product name"
                className="h-13 pl-3 text-lg  rounded-xl border border-gray-300"
              />
              <div className="flex gap-3 ">
                {imageUpLoading
                  ? "Uploading Image"
                  : previewImages.map((img) => {
                      return (
                        <div key={img} className="relative h-15 w-15">
                          <img
                            src={img.url}
                            alt=""
                            className="h-full w-full object-cover rounded"
                          />
                          <p
                            onClick={() => {
                              handleRemoveImage(img.public_id);
                            }}
                            className="text-red-500 font-medium absolute -top-3.5 -right-1.5 cursor-pointer"
                          >
                            X
                          </p>
                        </div>
                      );
                    })}
              </div>
            </div>
          </div>

          <div className="space-x-2 gap-6 borde">
            <label htmlFor="" className="text-lg font-medium">
              Category:{" "}
            </label>
            <select
              {...register("category", {
                required: "Select a Cateogry",
              })}
              name="category"
              className="border border-gray-300 pl-3 text-lg text-gray-700 w-70 h-10 rounded-xl outline-0"
            >
              <option value="" disabled>
                Select Category
              </option>
              {categories.map((category, i) => (
                <option key={i} value={category} className="">
                  {category}
                </option>
              ))}
            </select>
            {errors.category && (
              <p className="text-red-500 text-sm">{errors.category.message}</p>
            )}
          </div>
        </div>
        <div className="grid grid-cols-2 gap-x-5 mt-5">
          <button
            type="button"
            onClick={() => {
              if (typeof setShowModal === "function") {
                setShowModal(false);
                return;
              }
              navigate("/products");
            }}
            className="text-gray-500 text-lg h-13 border border-gray-300 rounded-xl cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={isLoading}
            className=" flex items-center justify-center gap-x-2 h-13 border border-gray-300 rounded-xl bg-linear-to-r from-teal-600 to-pink-600 text-white text-lg cursor-pointer"
          >
            {isLoading ? (
              <>
                <span className="h-5 w-5 border-2 border-t-teal-600 border-b-pink-600 border-l-teal-600 border-r-pink-600 rounded-full animate-spin"></span>{" "}
                Processing...
              </>
            ) : (
              "Add Product"
            )}
            {/* Add Product */}
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddProduct;
