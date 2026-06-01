import { useEffect } from "react";
import { createContext, useContext, useState } from "react";

const AdminContext = createContext();

export const useAdmin = () => {
  return useContext(AdminContext);
};

export const AdminProvider = ({ children }) => {
  const [products, setProducts] = useState([]);
  const [isFetchingProducts, setIsFetchingProducts] = useState(false);
  const [isfetchingOrders, setIsFetchingOrders] = useState(false);
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    fetchProducts();
    fetchOrders();
  }, []);

  const fetchProducts = async () => {
    try {
      setIsFetchingProducts(true);

      const res = await fetch("http://localhost:5000/api/products");
      const data = await res.json();

      if (!data.success || !res.ok) {
        throw new Error("Error fetching products");
      }

      return {
        success: true,
        products: data.products,
      };
    } catch (err) {
      console.log(err);
    } finally {
      setIsFetchingProducts(false);
    }
  };

  const fetchOrders = async () => {
    try {
      setIsFetchingOrders(true);

      const res = await fetch("http://localhost:5000/api/orders");
      const data = await res.json();

      if (!data.success || !res.ok) {
        throw new Error("Error fetching orders");
      }
      return {
        success: true,
        orders: data.orders,
      };
    } catch (err) {
      console.log("An error unexpected error has occured:", err);
    } finally {
      setIsFetchingOrders(false);
    }
  };

  const addProduct = async ({
    images,
    name,
    priceCents,
    rating,
    category,
    stock,
  }) => {
    try {
      const res = await fetch("http://localhost:5000/api/create-products", {
        method: "POST",
        headers: {
          "content-type": "application/json",
        },
        body: JSON.stringify({
          images,
          name,
          priceCents,
          rating,
          category,
          stock,
        }),
      });
      const data = await res.json();
      if (!data.success || !res.ok) {
        throw new Error("Failed to add product");
      }

      await fetchProducts();
      return true;
    } catch (err) {
      console.log("an error occured:", err);
    }
  };

  const deleteProductById = async (id) => {
    try {
      const res = await fetch(
        `http://localhost:5000/api/delete-product/${id}`,
        {
          method: "DELETE",
        },
      );
      const data = await res.json();
      if (!data.success || !res.ok) {
        throw new Error("Error deleting the product");
      }
      await fetchProducts();
      return { success: true };
    } catch (err) {
      console.log("An error unexpected error has occured:", err);
    } finally {
      setIsFetchingOrders(false);
    }
  };

  const fetchUsers = async () => {
    try {
      setIsLoading(true);
      const res = await fetch(`${import.meta.env.VITE_API_BASE_URL}/users`);
      const data = await res.json();
      if (!data.success || !res.ok) {
        throw new Error("Error Fetching Data");
      }
      return {
        success: true,
        users: data.users,
      };
    } catch (err) {
      console.log("Unknown Error:", err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AdminContext.Provider
      value={{
        fetchProducts,
        fetchOrders,
        addProduct,
        deleteProductById,
        fetchUsers
      }}
    >
      {children}
    </AdminContext.Provider>
  );
};
