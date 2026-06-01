import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate, useParams } from "react-router-dom";
import { LiaTimesSolid } from "react-icons/lia";

const UpdateProduct = ({ setShowModal, onUpdated }) => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [previewImages, setPreviewImages] = useState([]);
  const [imageUploading, setImageUploading] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [storedProduct, setStoredProduct] = useState(null);

  const categories = [
    "Technology",
    "Clothing",
    "Foot Wears",
    "Gadgets",
    "Gaming",
    "Foods",
    "Drinks",
  ];

  const defaultValues = {
    name: "",
    priceCents: "",
    category: "",
    stock: "",
  };

  const { register, formState, handleSubmit, reset } = useForm({
    defaultValues,
  });

  const productId = id || storedProduct?.id;

  useEffect(() => {
    const rawProduct = localStorage.getItem("product");

    if (!rawProduct) {
      return;
    }

    try {
      const product = JSON.parse(rawProduct);
      const isValidStoredProduct = product && (!id || product.id === id);

      if (!isValidStoredProduct) {
        return;
      }

      setStoredProduct(product);

      reset({
        name: product.name,
        priceCents: product.priceCents,
        category: product.category,
        stock: product.stock ?? "",
      });

      if (product.image) {
        setPreviewImages([
          {
            url: product.image,
            public_id: product.public_id || "existing",
          },
        ]);
      }
    } catch {
      setError("Failed to load saved product details");
    }
  }, [id, reset]);

  const { errors } = formState;

  const handleImageChange = async (e) => {
    setError(null);

    const files = Array.from(e.target.files);
    if (files.length === 0) {
      return;
    }

    const formData = new FormData();
    files.forEach((file) => {
      formData.append("files", file);
    });

    setImageUploading(true);

    try {
      const res = await fetch(`${import.meta.env.VITE_API_BASE_URL}/upload`, {
        method: "POST",
        body: formData,
      });
      const data = await res.json();

      if (!res.ok || !data.success) {
        setError(data.message || "Failed to upload image");
        return;
      }

      setPreviewImages((prev) => [...prev, ...data.image]);
      e.target.value = "";
    } catch (err) {
      setError(err.message || "Failed to upload image");
    } finally {
      setImageUploading(false);
    }
  };

  const handleRemoveImage = (publicId) => {
    setPreviewImages((prev) =>
      prev.filter((img) => img.public_id !== publicId),
    );
  };

  const onSubmit = async (formData) => {
    if (!productId) {
      setError("Product details were not found");
      return;
    }

    if (previewImages.length === 0) {
      setError("Please upload atleast one product image");
      return;
    }
    try {
      setIsLoading(true);
      const finalImage = previewImages.length > 0 ? previewImages[0].url : null;
      const res = await fetch(
        `${import.meta.env.VITE_API_BASE_URL}/update-product/${productId}`,
        {
          method: "PUT",
          headers: {
            "content-type": "application/json",
          },
          body: JSON.stringify({
            image: finalImage,
            name: formData.name,
            priceCents: formData.priceCents,
            stock: formData.stock,
            category: formData.category,
          }),
        },
      );
      const data = await res.json();
      console.log("data:", data);

      if (!res.ok || !data.success) {
        setError(data.message || "Failed to update product");
        return;
      }

      if (data.success || res.ok) {
        if (typeof onUpdated === "function") {
          await onUpdated();
        }
        if (typeof setShowModal === "function") {
          setShowModal(false);
        }
        navigate("/products");
      }
    } catch (err) {
      setError(err.message || "An unknown error has occured");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-white shadow-lg rounded-2xl p-6 max-w-2/3 w-full max-h-[90vh] overflow-y-auto mx-auto border border-gray-300">
      <div className="flex justify-between items-center mb-10">
        <h2 className="text-3xl font-medium">Update Product</h2>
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
      {error && <p className="mb-4 text-sm text-red-500">{error}</p>}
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
            name="name"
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
              name="priceCents"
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
              name="stock"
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
                htmlFor="image"
                className="font-semibold text-lg text-gray-600"
              >
                Product Image
              </label>
              <input
                {...register("image")}
                type="file"
                id="image"
                onChange={handleImageChange}
                placeholder="Enter product name"
                className="h-13 pl-3 text-lg  rounded-xl border border-gray-300"
              />
              <div className="flex gap-3 ">
                {imageUploading
                  ? "Uploading Image"
                  : previewImages.map((img) => {
                      return (
                        <div
                          key={img.public_id || img.url}
                          className="relative h-15 w-15"
                        >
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
              Category:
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
                <span className="h-5 w-5 border-2 border-t-teal-600 border-b-pink-600 border-l-teal-600 border-r-pink-600 rounded-full animate-spin"></span>
                Processing...
              </>
            ) : (
              "Confirm"
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default UpdateProduct;
